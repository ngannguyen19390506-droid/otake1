import { Text, Textarea } from '@chakra-ui/react'
import { StyleGrid, StyleGridItem } from 'component/StyledComponent'
import React from 'react'

const TextAreaForm = ({ value, onChangeValue, title, name, readOnly }: any) => {
  return (
    <StyleGrid templateColumns='repeat(5, 1fr)' gap={6}>
      <StyleGridItem colSpan={1} >
        <Text fontSize='12px' mt='12px' style={{ whiteSpace: 'nowrap', textAlign:'left' }} >{title}</Text>
      </StyleGridItem>
      <StyleGridItem colSpan={4} >
        <Textarea
          fontSize='12px'
          value={value}
          onChange={onChangeValue}
          name={name}
          size='md' border='1px' borderColor='#000' borderRadius='0'
          rows={5}
          readOnly={readOnly}
        />
      </StyleGridItem>
    </StyleGrid>
  )
}

export default TextAreaForm
