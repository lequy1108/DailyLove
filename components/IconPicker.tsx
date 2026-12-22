"use client";
import { useState, useTransition } from "react";
import { setAppIcon } from "@/app/actions";
import { useApp } from "./Shell";
import { appIcons, type AppIcon } from "@/lib/icons";

export function IconPicker() {
  const { icon } = useApp(), [pick, setPick] = useState<AppIcon>(icon), [msg, setMsg] = useState(""), [, start] = useTransition();
  const choose = (id: AppIcon) => {
    const before = pick; setPick(id); setMsg("");
    start(async () => { try { await setAppIcon(id); setMsg(`Đã chọn icon ${appIcons[id]}.`); } catch { setPick(before); setMsg("Chưa đổi được, bạn thử lại nhé."); } });
  };
  return (
    <fieldset className="icons">
      <legend>Icon app</legend>
      <div className="icon-grid">
        {Object.entries(appIcons).map(([id, name]) => (
          <label key={id}><input type="radio" name="app-icon" value={id} checked={pick === id} onChange={() => choose(id as AppIcon)} />
            <img src={`/icons/${id}.svg`} alt="" width={72} height={72} /><span>{name}</span></label>))}
      </div>
      <small>Chọn màu trước, rồi mở menu của trình duyệt và thêm web vào màn hình chính. Đã thêm từ trước thì xóa icon cũ và thêm lại để nhận màu mới. Mỗi máy chọn riêng.</small>
      <p className="saved" role="status">{msg}</p>
    </fieldset>
  );
}
