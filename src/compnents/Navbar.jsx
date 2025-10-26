import React, { useContext } from 'react'
import themecontext from './context';

const Navbar = () => {
    const theme = useContext(themecontext);
  return (
    <div>
      Hello , i am a Navbar and my color is {theme}
    </div>
  )
}

export default Navbar
