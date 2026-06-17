import { Input } from 'antd';

export const AntdInput = ({ placeholder, type }: any) => {
    return (
        <Input placeholder={placeholder} type={type} />
    )
};