import { Component, ReactNode } from 'react'

interface Props {
  onError:    () => void
  children:   ReactNode
  className?: string
}

interface State { hasError: boolean }

export default class Boundary3D extends Component<Props, State> {
  state: State = { hasError: false }

  componentDidCatch() {
    this.props.onError()
    this.setState({ hasError: true })
  }

  render() {
    if (this.state.hasError) return null
    return <div className={this.props.className}>{this.props.children}</div>
  }
}
