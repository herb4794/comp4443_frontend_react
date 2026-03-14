import { createContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import type { ContextTypes } from "./typeContent"


export const ContextObj = createContext<ContextTypes>({
  comp4443: "",
  myName: { name: "", age: 123 }
})

const ContextProvider = ({ children }: { children: ReactNode }) => {

  const [comp4443, setComp4443] = useState("")
  const [myName, setMyName] = useState<ContextTypes['myName']>({ name: "", age: 0 })

  useEffect(() => {

    const fetchName = async () => {
      try {
        const response = await fetch("/api/comp4442/salutation", {
          method: "POST"
        })

        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`)
        }
        const result = await response.json()
        setMyName(result)
      } catch (error) {
        console.error(error)

      }
    }

    const fetchData = async () => {
      try {
        const response = await fetch("/api/comp4442/hello")


        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`)
        }

        const result = await response.text()
        setComp4443(result)
      } catch (error) {
        console.log(error)
      }
    }

    fetchData()
    fetchName()
  }, [])

  const ContextValue: ContextTypes = {
    comp4443: comp4443,
    myName: myName

  }

  return (
    <ContextObj.Provider value={ContextValue}>
      {children}
    </ContextObj.Provider>
  )
}

export default ContextProvider
