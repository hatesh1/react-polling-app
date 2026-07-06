import Input from 'antd/es/input'

export const AntdInput = ({ placeholder, type, onChange, className, value, prefix, size = "large",
    required = false }: any) => {
    return (
        <Input placeholder={placeholder} type={type}
            onChange={onChange} className={className}
            value={value} prefix={prefix} size={size} required={required}
            style={{
                height: "48px",
                borderRadius: "12px",
                fontSize: "14px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "#ffffff",
            }}
        />
    )
};