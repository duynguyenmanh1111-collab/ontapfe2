import { Button, Form, Input, InputNumber, Select, message, Spin } from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:3000/notes";

interface Note {
  id: number;
  title: string;
  content: number;
  priority: string;
  duration: number;
}

function EditPage() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id } = useParams<{ id: string }>();

  const { data: noteData, isPending, isError } = useQuery<Note>({
    queryKey: ["note", id],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/${id}`);
      return res.data;
    },
    enabled: Boolean(id),
  });

  const updateMutation = useMutation({
    mutationFn: async (values: Omit<Note, "id">) => {
      return axios.put(`${API_URL}/${id}`, values);
    },
    onSuccess: () => {
      message.success("Cập nhật thành công");
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      navigate("/list");
    },
    onError: () => message.error("Cập nhật thất bại"),
  });

  useEffect(() => {
    if (noteData) {
      form.setFieldsValue(noteData);
    }
    if (isError) {
      message.error("Không tìm thấy ghi chú");
    }
  }, [noteData, isError, form]);

  if (isPending) return <div className="flex justify-center py-10"><Spin size="large" /></div>;

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-semibold mb-6">Chỉnh sửa ghi chú</h1>
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => updateMutation.mutate(values)}
      >
        <Form.Item
          label="Tiêu đề"
          name="title"
          rules={[
            { required: true, message: "Bắt buộc nhập" },
            { min: 5, message: "Tối thiểu 5 ký tự" }
          ]}
        >
          <Input placeholder="Nhập tiêu đề" />
        </Form.Item>

        <Form.Item
          label="Nội dung (Số)"
          name="content"
          rules={[
            { required: true, message: "Bắt buộc nhập số" },
            { type: "number", min: 0, message: "Giá trị tối thiểu là 0" }
          ]}
        >
          <InputNumber className="w-full" placeholder="Nhập số nội dung" />
        </Form.Item>

        <Form.Item
          label="Thời lượng (phút)"
          name="duration"
          rules={[{ required: true, message: "Bắt buộc nhập" }]}
        >
          <InputNumber min={0} className="w-full" />
        </Form.Item>

        <Form.Item
          label="Độ ưu tiên"
          name="priority"
          rules={[{ required: true, message: "Vui lòng chọn" }]}
        >
          <Select placeholder="Chọn độ ưu tiên">
            <Select.Option value="Thấp">Thấp</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Cao">Cao</Select.Option>
          </Select>
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          loading={updateMutation.isPending}
          block
        >
          Cap nhat
        </Button>
      </Form>
    </div>
  );
}

export default EditPage;