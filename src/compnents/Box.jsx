import React, { useContext } from 'react'
import themecontext from './context'

const Box = () => {
    const theme = useContext(themecontext)
  return (

    <div>
      Hello , i am  a box and my color is {theme}
    </div>
  )
}

export default Box
