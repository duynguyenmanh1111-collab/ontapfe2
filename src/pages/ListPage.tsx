import { Table, message, Popconfirm, Button, Space } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const API_URL = "http://localhost:3000/notes";

interface Note {
  id: number;
  title: string;
  content: string;
  priority: string;
  duration: number;
}

function ListPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // 1. Lấy dữ liệu bằng useQuery (Thay thế useEffect/useState)
  const { data: notes, isLoading } = useQuery({
    queryKey: ["notes"],
    queryFn: async () => {
      const res = await axios.get(API_URL);
      return res.data;
    },
  });


  const deleteMutation = useMutation({
    mutationFn: (id: number) => axios.delete(`${API_URL}/${id}`),
    onSuccess: () => {
      message.success("Xóa thành công");

      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: () => message.error("Xóa thất bại"),
  });

  const columns = [
    {
      title: "Nhan đề",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Nội dung",
      dataIndex: "content",
      key: "content",
    },
    {
      title: "Độ ưu tiên",
      dataIndex: "priority",
      key: "priority",
    },
    {
      title: "Thời lượng",
      dataIndex: "duration",
      key: "duration",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record: Note) => (
        <Space size="middle">
          <Button
            type="primary"
            onClick={() => navigate(`/edit/${record.id}`)}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Xác nhận xóa?"
            onConfirm={() => deleteMutation.mutate(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button danger loading={deleteMutation.isPending}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Danh sách ghi chú</h1>
      <Table
        columns={columns}
        dataSource={notes}
        loading={isLoading}
        rowKey="id"
      />
    </div>
  );
}

export default ListPage;