import { useMemo, useState } from "react";
import {
  Accordion,
  AppHeader,
  BottomAction,
  Checkbox,
  ConfirmDialog,
  PhotoField,
  TextField,
} from "./design-system/components";

interface Product {
  code: string;
  name: string;
  received: string;
  total: string;
  unit: string;
}

const products: Product[] = [
  {
    code: "123456",
    name: "Bột mì la bàn nâu 40kg",
    received: "",
    total: "30",
    unit: "Thùng",
  },
  {
    code: "234567",
    name: "Bột mì la bàn nâu 20kg",
    received: "",
    total: "30",
    unit: "Thùng",
  },
  {
    code: "345678",
    name: "Bột mì la bàn trắng",
    received: "",
    total: "30",
    unit: "Thùng",
  },
];

function ProductForm({
  index,
  product,
  attached,
  onAttach,
}: {
  index: number;
  product: Product;
  attached: boolean;
  onAttach: (attached: boolean) => void;
}) {
  const [allowReceiving, setAllowReceiving] = useState(false);

  return (
    <>
      <TextField
        appearance="filled"
        defaultValue={product.code}
        label="Mã sản phẩm"
        readOnly
        required
      />
      <TextField
        appearance="filled"
        defaultValue={product.name}
        label="Tên sản phẩm"
        readOnly
        required
      />
      <Checkbox
        checked={allowReceiving}
        label="Khách hàng đã nhận khuyến mãi"
        onChange={setAllowReceiving}
      />
      <TextField
        disabled={!allowReceiving}
        label="Số lượng khuyến mãi chưa nhận"
        placeholder="Nhập số lượng khuyến mãi chưa nhận"
        required
      />
      <TextField
        defaultValue={product.received}
        disabled={!allowReceiving}
        label="Số lượng khuyến mãi đã nhận"
        placeholder="Nhập số lượng khuyến mãi đã nhận"
        required
      />
      <TextField
        appearance="filled"
        defaultValue={product.total}
        label="Tổng số lượng khuyến mãi từng khách hàng"
        readOnly
        required
      />
      <TextField appearance="filled" defaultValue={product.unit} label="Đơn vị" readOnly required />
      <PhotoField
        attached={attached}
        onAdd={() => onAttach(true)}
        onRemove={() => onAttach(false)}
      />
      <span className="product-index" aria-hidden="true">
        {index + 1}
      </span>
    </>
  );
}

export default function App() {
  const [expanded, setExpanded] = useState(() => products.map(() => true));
  const [photos, setPhotos] = useState(() => products.map(() => false));
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const complete = useMemo(() => photos.every(Boolean), [photos]);

  const updatePhoto = (index: number, attached: boolean) => {
    setPhotos((current) =>
      current.map((value, itemIndex) => (itemIndex === index ? attached : value)),
    );
  };

  return (
    <main className="app-shell">
      <AppHeader title="Ghi nhận CT hỗ trợ bán hàng" />
      <div className="section-label">Chương trình khuyến mãi kèm hàng bán</div>
      <div className="form-content">
        {products.map((product, index) => (
          <Accordion
            expanded={expanded[index]}
            key={product.code}
            onToggle={() =>
              setExpanded((current) =>
                current.map((value, itemIndex) => (itemIndex === index ? !value : value)),
              )
            }
            title={`${product.code.slice(0, 4)}- ${product.name}`}
          >
            <ProductForm
              attached={photos[index]}
              index={index}
              onAttach={(attached) => updatePhoto(index, attached)}
              product={product}
            />
          </Accordion>
        ))}
      </div>
      {submitted && (
        <div className="success-message" role="status">
          Đã ghi nhận chương trình hỗ trợ bán hàng.
        </div>
      )}
      <BottomAction disabled={!complete} label="Gửi" onClick={() => setDialogOpen(true)} />
      <ConfirmDialog
        onCancel={() => setDialogOpen(false)}
        onConfirm={() => {
          setDialogOpen(false);
          setSubmitted(true);
        }}
        open={dialogOpen}
      />
    </main>
  );
}
