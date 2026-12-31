// Everything the Studio asks the database, in one place (29 Dec 2026). What's
// in it, and who can do what, is in database/setup.sql. `client` is
// Supabase's own (login.js makes it). Its tests are in
// tests/shared.test.mjs.

// The most rows it gives at once, and how many whole journeys to ask for
// together.
const PAGE = 1000
const AT_ONCE = 12

const DRAFT = 'id,source,status,revision,created_at,saved_at,saved_by,published_revision,published_version'
const PUBLISHED = 'id,version,position,is_live'

// Someone else saved the journey after it was opened here.
export class SavedSince extends Error {
  constructor({ by, at }) {
    super(`${by ?? 'Someone else'} saved this journey while you had it open. Exit and open it again to see what’s changed.`)
    this.by = by
    this.at = at
  }
}

// Your Guide's part (database/guide.sql) is put in after the rest, so it may
// not be there yet. That's how the database says there's no such function.
const NO_SUCH_FUNCTION = ['PGRST202', '42883']

export class NoGuideYet extends Error {
  constructor() {
    super('Your Guide isn’t set up in the database yet.')
  }
}

const UNREACHABLE = 'The database can’t be reached. Check your connection and try again.'

function problemWith(error, status) {
  if (error.code === 'UF001') {
    return new SavedSince(JSON.parse(error.details))
  }
  if (!status) {
    return new Error(UNREACHABLE)
  }
  if (status === 401) {
    return new Error('You’re not logged in any more. Log in again, then try once more.')
  }
  return new Error(error.message)
}

// Waits for an answer, and throws anything that went wrong in plain words.
async function answerTo(request) {
  const { data, error, status } = await request
  if (error) {
    throw problemWith(error, status)
  }
  return data
}

export function databaseOn(client) {
  const from = (table) => client.from(table)
  const run = (name, args) => answerTo(client.rpc(name, args))

  async function runGuide(name, args) {
    const { data, error, status } = await client.rpc(name, args)
    if (error) {
      throw NO_SUCH_FUNCTION.includes(error.code) ? new NoGuideYet() : problemWith(error, status)
    }
    return data
  }

  async function everyRow(ask) {
    const rows = []
    for (let start = 0; ; start += PAGE) {
      const some = await answerTo(ask().range(start, start + PAGE - 1))
      rows.push(...some)
      if (some.length < PAGE) {
        return rows
      }
    }
  }

  async function whole(table, fields, ids) {
    const asks = []
    for (let start = 0; start < ids.length; start += AT_ONCE) {
      asks.push(answerTo(from(table).select(`${fields},data`).in('id', ids.slice(start, start + AT_ONCE))))
    }
    return (await Promise.all(asks)).flat()
  }

  const savedVersions = (id) =>
    answerTo(
      from('versions')
        .select('id,journey_id,name,saved_at,saved_by')
        .eq('journey_id', id)
        .order('saved_at', { ascending: false })
        .order('id', { ascending: false }),
    )

  return {
    // --- Reading ---
    // The lists are without the journeys themselves, which are only asked for
    // when they're new or changed.
    team: () => answerTo(from('team').select('user_id,name')),
    drafts: () => everyRow(() => from('drafts').select(DRAFT).order('id')),
    wholeDrafts: (ids) => whole('drafts', DRAFT, ids),
    published: () => everyRow(() => from('published_journeys').select(PUBLISHED).order('position').order('id')),
    wholePublished: (ids) => whole('published_journeys', PUBLISHED, ids),
    versions: savedVersions,
    versionData: async (id) => (await answerTo(from('versions').select('data').eq('id', id)))[0]?.data ?? null,
    pictures: () => everyRow(() => from('pictures').select('id,name,type,width,height,checksum,info,added_at').order('id')),

    // --- Changing ---
    // `revision` is the save it was changed from (0 for a new one). Null saves
    // over whatever's there.
    save: ({ data, source, name, revision }) =>
      run('save_draft', { p_id: data.id, p_data: data, p_source: source, p_name: name, p_revision: revision }),
    setStatus: (id, status, revision) => run('set_status', { p_id: id, p_status: status, p_revision: revision }),
    remove: (id) => run('delete_draft', { p_id: id }),
    publish: (data, revision) => run('publish_journey', { p_id: data.id, p_data: data, p_revision: revision }),
    takeOut: (id) => run('take_out', { p_id: id }),
    copyIn: (rows) => run('copy_in', { p_rows: rows }),

    // --- Your Guide ---
    // How it's set, its access codes, and the last 30 days.
    guide: () => runGuide('guide_overview'),
    // `days` is how long the code works for, or null for always. It's the
    // only time the code itself is given.
    makeGuideCode: ({ name, aDay, days }) =>
      runGuide('guide_make_code', { p_name: name, p_questions_a_day: aDay, p_days: days }),
    switchGuideCode: (id, isOn) => runGuide('guide_switch_code', { p_id: id, p_is_on: isOn }),
    changeGuide: (settings) => runGuide('guide_change_settings', { p_settings: settings }),

    // --- Pictures ---
    // The file first, then what's known about it. Gives back what's kept,
    // which is the one that was there already if it's the same picture.
    async addPicture(picture, file) {
      await upload('studio-pictures', picture.id, file)
      return run('add_picture', { p_picture: picture })
    },
    setPictureInfo: (id, info) => run('set_picture_info', { p_id: id, p_info: info ?? null }),
    async pictureFile(id) {
      const { data, error } = await client.storage.from('studio-pictures').download(id)
      if (error) {
        throw new Error('That picture couldn’t be fetched. Try again in a moment.')
      }
      return data
    },
    // A photo made for a published journey, at 'journey/name.jpg'. Its name's
    // made from what's in it, so one that's there already is the same one.
    addPhoto: (path, file) => upload('journey-photos', path, file, { canBeThere: true }),
  }

  async function upload(place, path, file, { canBeThere = false } = {}) {
    const { error } = await client.storage
      .from(place)
      .upload(path, file, { contentType: file.type, cacheControl: '31536000', upsert: false })
    if (!error) {
      return
    }
    const status = Number(error.statusCode ?? error.status)
    if (status === 409 && canBeThere) {
      return
    }
    if (status === 415 || /mime type/i.test(error.message)) {
      throw new Error('That kind of picture can’t be used. Save it as a JPG or PNG first.')
    }
    throw new Error(status ? `The photo couldn’t be uploaded: ${error.message}` : UNREACHABLE)
  }
}
