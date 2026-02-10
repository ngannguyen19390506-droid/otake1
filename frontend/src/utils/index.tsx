import { DATE_TIME_NAME_PDF } from 'constant/date'
import dayjs from 'dayjs'

export * from './constant'
export * from './cookie'
export * from './dataTime'

/**Chau Tran: Add class */
export * from './temperature'

export const getNamePdf = () => {
    const nameHard = "まるくるシステム"
    const date = dayjs(new Date())
    const nameDateTime = date.format(DATE_TIME_NAME_PDF)
    return `${nameHard}_${nameDateTime}`
}

export const getMsgError = (errorResponse: any) =>{
    try { 
        const dataMsg = typeof errorResponse?.data === "string" ?  "" : errorResponse?.data || {}
        const arrayMsg = Object.values(dataMsg)
        return ( errorResponse?.data?.error  || errorResponse?.data?.messages || errorResponse?.data?.message || arrayMsg[0] || "") as string
    } catch (e:any) {
        return ""
    }
} 