import Input  from 'antd/es/input'

export const PasswordInput = ({ placeholder, onChange }: any) => {
    return (
        <Input.Password placeholder={placeholder} onChange={onChange} />
    );
};