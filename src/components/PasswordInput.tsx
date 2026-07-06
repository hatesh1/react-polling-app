import Input  from 'antd/es/input'
import { LockOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';

export const PasswordInput = ({ placeholder, onChange, value, prefix, size = "large" }: any) => {

    return (
        <Input.Password placeholder={placeholder} onChange={onChange} value={value}
        prefix={prefix || <LockOutlined style={{ color: 'rgba(255,255,255,0.4)' }} />}
         iconRender={(visible) =>
        visible ? (
          <EyeOutlined style={{ color: 'rgba(255,255,255,0.4)' }} />
        ) : (
          <EyeInvisibleOutlined style={{ color: 'rgba(255,255,255,0.4)' }} />
        )
      }
      size={size}
      style={{
        height: "48px",
        borderRadius: "12px",
        background: "rgba(255, 255, 255, 0.08)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        color: "#ffffff",
      }}
        />
    );
};