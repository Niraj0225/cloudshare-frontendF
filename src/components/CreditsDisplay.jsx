import { CreditCard } from 'lucide-react'
import React from 'react'

const CreditsDisplay = ({credits}) => {
  console.log("credits form usercredits", credits);
  return (
    <div className="flex items-center gap-1 bg-blue-100 py-1.5 px-3 rounded-full text-blue-700">
        <CreditCard/>
        <span className="font-medium">{credits} </span>
        <span className="text-sm font-medium">Credits</span>
    </div>
  )
}

export default CreditsDisplay