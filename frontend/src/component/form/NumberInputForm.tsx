import { NumberDecrementStepper, NumberInput, NumberInputField, NumberInputStepper } from '@chakra-ui/number-input'
import { StyleGrid, StyleGridItem } from 'component/StyledComponent'

const NumberInputForm = ({ title, min, max, value, changeValue, unit, col = 5 }: any) => {
  const setValue = (value: any) => {
    if (value > max) {
      changeValue(max)
    } else if (value < min) {
      changeValue(min)
    } else {
      changeValue(value)
    }
  }
  return (
    <StyleGrid templateColumns={`repeat(${col}, 1fr)`} gap={6}>
      <StyleGridItem colSpan={1} >
        <p>{title}</p>
      </StyleGridItem>
      <StyleGridItem colSpan={col - 1} >
        <div className='flex flex-row' >
          <NumberInput step={1} value={value} onChange={(value) => setValue(value)} min={min} max={max} width="100px" borderRadius='5px'
            borderColor='#000'  >
            <NumberInputField />
            <NumberInputStepper>
              {/* <NumberIncrementStepper /> */}
              <NumberDecrementStepper border='0px' />
            </NumberInputStepper>
          </NumberInput>
          <p className='mt-2 ml-3 text-sm' >{unit}</p>
        </div>

      </StyleGridItem>
    </StyleGrid>

  )
}

export default NumberInputForm
