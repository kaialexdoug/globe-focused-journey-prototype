import { Component } from 'react'

// Keeps a problem in one part of a screen to that part: `sorry` shows in its
// place, and it tries again once `watch` changes (the journey, say). Without
// it, one block that can't be drawn would take the whole editor down with it,
// and whatever hadn't been saved.
export default class Careful extends Component {
  state = { failed: false, watch: this.props.watch }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  static getDerivedStateFromProps({ watch }, state) {
    return watch === state.watch ? null : { failed: false, watch }
  }

  render() {
    return this.state.failed ? this.props.sorry : this.props.children
  }
}
