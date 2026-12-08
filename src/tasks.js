const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function laNgayThat(due) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(due);
  if (!m) {
    return false;
  }
  const nam = Number(m[1]);
  const thang = Number(m[2]);
  const ngay = Number(m[3]);
  const d = new Date(nam, thang - 1, ngay);
  return d.getFullYear() === nam && d.getMonth() === thang - 1 && d.getDate() === ngay;
}
function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim().length < 1) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (title.trim().length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null && (typeof due !== 'string' || !laNgayThat(due))) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  let so = 0;
  for (const t of list) {
    const m = /^T(\d+)$/.exec(t.id);
    if (m && Number(m[1]) > so) {
      so = Number(m[1]);
    }
  }
  const moi = { id: 'T' + (so + 1), title: title.trim(), due, done: false };
  return [...list, moi];
}
module.exports = { tasks, markDone, addTask };
