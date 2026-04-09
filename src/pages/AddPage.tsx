import { Button, Form, Input, InputNumber, Select, message } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

const API_URL = "http://localhost:3000/notes";

function AddPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data: any) => axios.post(API_URL, data),
    onSuccess: () => {
      message.success("Thêm thành công");
      navigate("/list");
    },
    onError: () => message.error("Thêm thất bại"),
  });

  return (
    <div className="max-w-2xl mx-auto" style={{ padding: '20px' }}>
      <h1 className="text-2xl font-semibold mb-6">Thêm ghi chú mới</h1>
      <Form form={form} layout="vertical" onFinish={(v) => mutation.mutate(v)}>


        <Form.Item
          label="Tiêu đề"
          name="title"
          rules={[{ required: true, message: "Vui lòng nhập!" }, { min: 5, message: "Tối thiểu 5 ký tự" }]}
        >
          <Input placeholder="Nhập tiêu đề" />
        </Form.Item>


        <Form.Item
          label="Nội dung (Số)"
          name="content"
          rules={[{ required: true, message: "Vui lòng nhập số!" }]}
        >
          <InputNumber min={0} className="w-full" placeholder="Nhập số nội dung" />
        </Form.Item>


        <Form.Item
          label="Thời lượng (phút)"
          name="duration"
          rules={[{ required: true, message: "Vui lòng nhập thời lượng!" }]}
        >
          <InputNumber min={0} className="w-full" />
        </Form.Item>


        <Form.Item
          label="Độ ưu tiên"
          name="priority"
          rules={[{ required: true, message: "Vui lòng chọn!" }]}
        >
          <Select placeholder="Chọn độ ưu tiên">
            <Select.Option value="Low">Thấp</Select.Option>
            <Select.Option value="Medium">Trung bình</Select.Option>
            <Select.Option value="High">Cao</Select.Option>
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={mutation.isPending} block>
          Thêm ghi chú
        </Button>
      </Form>
    </div>
  );
}

export default AddPage;