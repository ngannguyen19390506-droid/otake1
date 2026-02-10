import { TimePicker } from 'antd';
import {DownOutlined} from '@ant-design/icons'
import './style.scss'

export default function TimeRangePicker() {
    const format = 'HH:mm';
    return (
        <div className='flex items-center'>
            <p className='z-[9] absolute left-[73px]'>~</p>
            <TimePicker.RangePicker placeholder={['7:30', '8:30']} className='timeRangePicker' format={format} />
        </div>
    )
}
