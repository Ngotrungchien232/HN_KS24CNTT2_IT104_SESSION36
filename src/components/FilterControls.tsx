import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";

import React from "react";

interface FilterControlsProps {
  status: string;
  search: string;
  onStatusChange: (status: string) => void;
  onSearchChange: (search: string) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({
  status,
  search,
  onStatusChange,
  onSearchChange,
}) => {
  return (
    <div className="mt-6 flex gap-4 items-center bg-white p-5 rounded-2xl shadow-md mb-6">
      <FormControl size="small" className="w-44">
        <InputLabel>Trạng thái</InputLabel>
        <Select
          value={status}
          label="Trạng thái"
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <MenuItem value="all">Tất cả</MenuItem>
          <MenuItem value="completed">Hoàn thành</MenuItem>
          <MenuItem value="active">Chưa hoàn thành</MenuItem>
        </Select>
      </FormControl>

      {/* Đã bỏ bộ lọc theo ưu tiên theo yêu cầu */}

      <TextField
        label="Tìm kiếm"
        variant="outlined"
        size="small"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1"
      />
    </div>
  );
};

export default FilterControls;
