import React from 'react';
import { Select, SelectProps, Space } from 'antd';

interface ISelectProps extends SelectProps {
    className?: string
}
export default function SelectCustom({ className = '', ...props }: ISelectProps) {
    return (
        <Select
            className={className}
            {...props}
        />
    )

}
