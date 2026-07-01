import Input from 'antd/es/input'

export const AntdInput = ({ placeholder, type, onChange }: any) => {
    return (
        <Input placeholder={placeholder} type={type}
        onChange={onChange}
        />
    )
};