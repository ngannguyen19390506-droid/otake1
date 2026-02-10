import { Text } from '@chakra-ui/react'
import { StyleTitle } from 'component/StyledComponent'
import TextAreaForm from '../TextAreaForm'

const ManagementPlanDisabilityForm = ({ defaultValue, onChangeValue }: any) => {
  return (
    <div className='text-left' >
      <StyleTitle >
        ■介護
      </StyleTitle>
      <TextAreaForm value={defaultValue.aidPolicy} onChangeValue={onChangeValue} title='総合的な援助の方針' name="aidPolicy" />
      <TextAreaForm value={defaultValue.personIntention} onChangeValue={onChangeValue} title='本人及び家族の意向' name="personIntention" />
      <TextAreaForm value={defaultValue.aidPurpose} onChangeValue={onChangeValue} title='援助、目的' name="aidPurpose" />
      <Text fontSize='14px' pl='10px'>◯長期目標</Text>
    </div>
  )
}

export default ManagementPlanDisabilityForm
