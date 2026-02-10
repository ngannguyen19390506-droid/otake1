import { Form, FormProps, Checkbox, DatePicker } from 'antd';
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import SelectCustom from '../input/Select';
import TimeRangePicker from '../input/TimeRangePicker';
import './style.scss'
import { ButtonOutline, ButtonSolid } from 'component/button';

interface IFormRegisterProps extends FormProps {
    className?: string,
}

export default function FormRegister({ className = '', ...props }: IFormRegisterProps) {
    return (
        <Form className='mt-[26px]'>
            <Form.Item label="日にち">
                <DatePicker className='datePickerCustom' placeholder='選択してください' />
            </Form.Item>
            <Form.Item label="時間">
                <TimeRangePicker />
            </Form.Item>
            <Form.Item label="お客様">
                <SelectCustom
                    defaultValue="井上 隆代"
                    options={[
                        { value: '井上 隆代', label: '井上 隆代' },
                        { value: '井上 隆代', label: '井上 隆代' },
                        { value: '井上 隆代', label: '井上 隆代' },
                        { value: '井上 隆代', label: '井上 隆代', disabled: true },
                    ]} />
            </Form.Item>
            <Form.Item label="サービス名称。">
                <SelectCustom
                    defaultValue="(障害)身体"
                    options={[
                        { value: '(障害)身体', label: '(障害)身体' },
                        { value: '(障害)身体', label: '(障害)身体' },
                        { value: '(障害)身体', label: '(障害)身体' },
                        { value: '(障害)身体', label: '(障害)身体', disabled: true },
                    ]} />
            </Form.Item>
            <Form.Item label="サービス内容">
                <SelectCustom
                    defaultValue="排泄介助・体位交換"
                    options={[
                        { value: '排泄介助・体位交換', label: '排泄介助・体位交換' },
                        { value: '排泄介助・体位交換', label: '排泄介助・体位交換' },
                        { value: '排泄介助・体位交換', label: '排泄介助・体位交換' },
                        { value: '排泄介助・体位交換', label: '排泄介助・体位交換', disabled: true },
                    ]} />
            </Form.Item>
            <Form.Item label="介護スタッフ">
                <SelectCustom
                    defaultValue="◯◯◯◯◯"
                    options={[
                        { value: '◯◯◯◯◯', label: '◯◯◯◯◯' },
                        { value: '◯◯◯◯◯', label: '◯◯◯◯◯' },
                        { value: '◯◯◯◯◯', label: '◯◯◯◯◯' },
                        { value: '◯◯◯◯◯', label: '◯◯◯◯◯', disabled: true },
                    ]} />
            </Form.Item>
            <Form.Item name="remember" valuePropName="checked">
                <Checkbox>該当時間内に勤務中・勤務予定の者のみ表示</Checkbox>
            </Form.Item>
            <div className='flex justify-end gap-x-[8px] mb-[38px]'>
                <ButtonOutline className='!max-h-[35px] !text-[14px] !leading-[24px] !px-[16px]'>キャンセル</ButtonOutline>
                <ButtonSolid className='!max-h-[35px] !text-[14px] !leading-[24px] !px-[54px]'>保存</ButtonSolid>
            </div>
        </Form>
    )
}
