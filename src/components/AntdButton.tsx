import Button from 'antd/es/button';

export const AntdButton = ({
  text,
  onClick,
  type = "primary",
  icon,
  size = "large",
  loading = false,
  danger = false,
  block = true,
  color,
}: any) => (
  <Button
    type={type}
    onClick={onClick}
    icon={icon}
    size={size}
    loading={loading}
    danger={danger}
    block={block}
    style={{
      height: "45px",
      fontSize: "16px",
      fontWeight: "600",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px"
    }}
    color={color}
    variant="solid"
  >
    {text}
  </Button>
);