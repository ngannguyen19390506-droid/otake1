import { Checkbox, Input, Text } from '@chakra-ui/react'
import { Form } from 'antd'
import { FlexRow, StyleGrid, StyleGridItem } from 'component/StyledComponent'
import React from 'react'

const Sheet2Checkbox = ({ title, content = [],
  sign = '', isRequire = false, nameText, name = [], disable = false, col = 5, fontSize="14px" }: any) => {
  return (
    <StyleGrid templateColumns={`repeat(${col}, 1fr)`} gap={6} >
      <StyleGridItem colSpan={1} >
        <Text fontSize={fontSize} style={{ color: '#555555' }} > <span style={{ color: `${isRequire && 'var(--primary-color)'}` }}>{sign}</span>{title}</Text>
      </StyleGridItem>
      <StyleGridItem colSpan={col - 1} >
        <FlexRow>
          {name && name.map((item: any, index: number) => (
            <Form.Item name={name[index]} valuePropName="checked" >
              <Checkbox key={index}
                mr='15px' disabled={disable} colorScheme='brand2' 
                // name={name[index]} isChecked={item} onChange={changeValue}
                borderColor='var(--primary-text-dark)'  >
                <Text fontSize={fontSize} whiteSpace='nowrap' >{content[index]}</Text>
              </Checkbox>
            </Form.Item>

          ))}
        </FlexRow>
        <Form.Item name={nameText} >
          <Input fontSize='12px' type="text" disabled={disable}
            height='40px' placeholder='特記事項'
            border='1px' borderColor='#000' borderRadius='0'
          />
        </Form.Item>

      </StyleGridItem>
    </StyleGrid>
  )
}

export default Sheet2Checkbox
