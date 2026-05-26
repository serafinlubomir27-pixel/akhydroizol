declare module 'react-compare-image' {
  import { ReactNode } from 'react'
  interface Props {
    leftImage: string
    rightImage: string
    leftImageLabel?: string
    rightImageLabel?: string
    sliderLineColor?: string
    sliderLineWidth?: number
    handle?: ReactNode
  }
  const ReactCompareImage: (props: Props) => JSX.Element
  export default ReactCompareImage
}
