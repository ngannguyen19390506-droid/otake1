import { Table, Tbody, Tr } from '@chakra-ui/react'
import { StyleTd, StyleTr } from 'component/StyledComponent'

export default function TableInfoShift({ dataHeadTd, dataTable }: any) {
    let dataTableNull = [];
    for (let i = 0; i < 10; i++) {
        dataTableNull.push({ name: '-', time: '-' });
    }
    return (
        <Table className='h-fit'>
            <Tbody>
                <StyleTr className='!max-h-[38px]'>
                    {dataHeadTd?.map((title: any, index: any) =>
                        <StyleTd className='!border !boder-solid !border-[#000000] !h-[38px] !px-3 !py-0 font-bold !text-left' key={index}>{title}</StyleTd>
                    )}
                </StyleTr>
                {dataTable?.length > 0 ? (dataTable.map((item: any, index: any) => (
                    <Tr key={index} className={index % 2 !== 0 ? 'bg-[#F5F4F2]' : ''}>
                        <StyleTd className='!border !boder-solid !border-[#000000] !h-0 !px-3 !py-0 w-6/12 !text-left' whiteSpace='nowrap' >
                            {item?.name || '-'}
                        </StyleTd>
                        <StyleTd className='!border !boder-solid !border-[#000000] !h-[38px] !px-3 !py-0 w-6/12 !text-left' whiteSpace='nowrap' >
                            {item?.time || '-'}
                        </StyleTd>
                    </Tr>
                ))) : ( dataTableNull?.map((item: any, index: any) => (
                    <Tr key={index} className={index % 2 !== 0 ? 'bg-[#F5F4F2]' : ''}>
                        <StyleTd className='!border !boder-solid !border-[#000000] !h-0 !px-3 !py-0 w-6/12 !text-left' whiteSpace='nowrap' >
                            {item.name}
                        </StyleTd>
                        <StyleTd className='!border !boder-solid !border-[#000000] !h-[38px] !px-3 !py-0 w-6/12 !text-left' whiteSpace='nowrap' >
                            {item.time}
                        </StyleTd>
                    </Tr>
                )))}

            </Tbody>
        </Table>
    )
}
