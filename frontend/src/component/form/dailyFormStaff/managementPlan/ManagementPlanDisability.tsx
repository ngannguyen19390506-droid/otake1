import { FlexRow } from 'component/StyledComponent'
import { ButtonOutline, ButtonSolid } from 'component/button'
import { MonthButtonForm } from 'component/timeBtn'
import moment from 'moment'
import React, { useState, useEffect } from 'react'
import { TableDailySchedule } from 'component/table/dailyTable'
import TextAreaForm from '../TextAreaForm'
import { Box, Text } from '@chakra-ui/react'
import Clock from 'assets/time.png'
import ManagementPlanDisabilityForm from './ManagementPlanDisabilityForm'

const ManagementPlanDisability = () => {
  const [month, setMonth]: any = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
  const [lastMonth, setLastMonth]: any = useState(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0))
  const [totalDate, setTotalDate]: any = useState([])
  const [totalDayWeek, setTotalDayWeek]: any = useState([])
  useEffect(() => {
    const totalDay = []
    const totalDaysWeek = []
    if (month && lastMonth) {
      for (let index = 0; index < lastMonth.getDate(); index++) {
        totalDay.push(index + 1)
        totalDaysWeek.push(moment(month).add(index, 'days').format('ddd'))
      }
    }
    setTotalDayWeek(totalDaysWeek)
    setTotalDate(totalDay)
  }, [month, lastMonth])

  const getPreviousMonth = () => {
    const newDate = moment(month).subtract(1, 'months').format()
    const newLastDate = moment(lastMonth).subtract(1, 'months').format()
    setLastMonth(new Date(new Date(newLastDate).getFullYear(), new Date(newLastDate).getMonth() + 1, 0))
    setMonth(new Date(newDate))
  }
  const getNextMonth = () => {
    const newDate = moment(month).add(1, 'months').format()
    const newLastDate = moment(lastMonth).add(1, 'months').format()
    setLastMonth(new Date(new Date(newLastDate).getFullYear(), new Date(newLastDate).getMonth() + 1, 0))
    setMonth(new Date(newDate))
  }
  const [defaultValue, setDefaultValue] = useState({
    aidPolicy: '',
    personIntention: '',
    aidPurpose: '',
    remark: ''
  })

  const [schedule, setSchedule] = useState([
    {
      serviceName: '身体介護1',
      offerStartHrs: '11',
      offerStartMin: '00',
      offerEndHrs: '11',
      offerEndMin: '30',
      serviceContent: '入浴',
      date: []
    }
  ])

  const onChangeValue = (evt: any) => {
    const name = evt.target.name
    setDefaultValue({ ...defaultValue, [name]: evt.target.value })
  }


  return (
    <div >
      <FlexRow className='justify-between' >
        <MonthButtonForm getPreviousMonth={getPreviousMonth} getNextMonth={getNextMonth} month={month} />
        <FlexRow>
          <ButtonSolid width='137px' height='35px' fontSize='16px' m={3}>先月よりコピー</ButtonSolid>
          <ButtonSolid width='137px' height='35px' fontSize='16px' m={3}>編集</ButtonSolid>
        </FlexRow>
      </FlexRow>
      <ManagementPlanDisabilityForm
        defaultValue={defaultValue} onChangeValue={onChangeValue} />
      <TableDailySchedule totalDate={totalDate && totalDate} totalDayWeek={totalDayWeek && totalDayWeek} 
      schedule={schedule && schedule} setSchedule={setSchedule} />

      <Box height='85px' />
      <TextAreaForm defaultValue={defaultValue.remark} onChangeValue={onChangeValue} title='備考' name="remark" />
      <FlexRow className='justify-between' >
        <FlexRow className='ml-3' >
          <img src={Clock} alt="" style={{height:'16px', width:'16px' }}/>
          <Text fontSize='12px' className='mx-2' >履歴一覧</Text>
        </FlexRow>
        <FlexRow>
          <ButtonOutline width='137px' height='35px' fontSize='16px' m={3}>キャンセル</ButtonOutline>
          <ButtonSolid width='137px' height='35px' fontSize='16px' m={3}>保存</ButtonSolid>
        </FlexRow>
      </FlexRow>
    </div>
  )
}

export default ManagementPlanDisability
