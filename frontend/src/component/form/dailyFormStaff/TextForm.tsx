import { Input, Text } from '@chakra-ui/react'
import { StyleGrid, StyleGridItem } from 'component/StyledComponent'
import React from 'react'

const TextForm = ({ value, onChangeValue, title, name, type="text", width="100%", readOnly }: any) => {
  return (
    <StyleGrid templateColumns='repeat(5, 1fr)' gap={6}>
      <StyleGridItem colSpan={1} >
        <Text fontSize='12px' mt='12px' style={{ whiteSpace: 'nowrap', textAlign: 'left' }} >{title}</Text>
      </StyleGridItem>
      <StyleGridItem colSpan={4} >
        <Input readOnly={readOnly} fontSize='12px' type={type}
          value={value} height='40px' width={width}
          onChange={onChangeValue} border='1px' borderColor='#000' borderRadius='0'
          name={name} />
      </StyleGridItem>
    </StyleGrid>
  )
}

export default TextForm
