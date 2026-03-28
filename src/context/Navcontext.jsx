import React, { createContext } from 'react'
import { useState } from 'react'
export   const NavbarContext=createContext()
const Navcontext = ({children}) => {

const [navOpen, setnavOpen] = useState(false)
  return (
    <div>
<NavbarContext.Provider value={[navOpen, setnavOpen]}>
    {children}
</NavbarContext.Provider>

    </div>
  )
}

export default Navcontext