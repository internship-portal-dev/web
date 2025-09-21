<script lang="ts">
    import {APILogout} from '$lib'; 

    const Logout = async () =>{
        await APILogout();
    }
</script>

<div class="navbar bg-base-100 shadow-sm">
    <div class="flex-1">
        <a href="/" class="btn btn-ghost text-xl">Lac Hong university</a>
    </div>
    <div class="flex-none">
       <button class="text-error hover:cursor-pointer" onclick="{Logout}">Đăng xuất</button>
    </div>
</div>

<div class="p-4 space-y-6">
    <div class="flex flex-col gap-4 lg:flex-row">
        <div class="stats stats-vertical lg:stats-horizontal shadow w-full">
            <div class="stat">
                <div class="stat-title">Tổng giờ đã thực tập</div>
                <div class="stat-value">400h</div>
                <div class="stat-desc">Mục tiêu 700h • còn 300h</div>
            </div>
            <div class="stat">
                <div class="stat-title">Tháng này</div>
                <div class="stat-value">100h</div>
                <div class="stat-desc">↗︎ +22% so với tháng trước</div>
            </div>
            <div class="stat">
                <div class="stat-title">Số ngày đã đi</div>
                <div class="stat-value">48</div>
                <div class="stat-desc">Trong 3 tháng gần nhất</div>
            </div>
        </div>
        <div class="card bg-base-100 shadow w-full">
            <div class="card-body">
                <div class="flex items-center justify-between">
                    <h2 class="card-title">Trạng thái thực tập</h2>
                    <div class="badge badge-success badge-lg">
                        Đang thực tập
                    </div>
                </div>
                <p class="text-sm text-base-content/70">
                    Bắt đầu: 01/06/2025 • Dự kiến kết thúc: 30/09/2025
                </p>
                <progress
                    class="progress progress-primary w-full"
                    value="57"
                    max="100"
                ></progress>
                <div class="text-xs text-base-content/60">Hoàn thành 57%</div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="card bg-base-100 shadow">
            <div class="card-body">
                <h2 class="card-title">Giảng viên hướng dẫn</h2>
                <div class="flex items-center gap-4">
                    <div class="avatar">
                        <div class="w-16 rounded-full">
                            <img
                                src="https://i.pravatar.cc/160?img=15"
                                alt="GVHD"
                            />
                        </div>
                    </div>
                    <div>
                        <div class="font-semibold">XXXXXXXXXXX</div>
                        <div class="text-sm text-base-content/70">
                            Khoa CNTT
                        </div>
                        <div class="text-sm text-base-content/70">XXXXX</div>
                        <div class="text-sm text-base-content/70">XXXX</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card bg-base-100 shadow">
            <div class="card-body">
                <h2 class="card-title">Đơn vị thực tập</h2>
                <div class="flex items-start gap-4">
                    <div class="w-full">
                        <div class="font-semibold">
                            KHOA CNTT - Câu lạc bộ lập trình (B301)
                        </div>
                        <div class="text-sm text-base-content/70">Đợt thực tập</div>
                        <div class="text-sm text-base-content/70">
                            Dự án: XXXXXXX
                        </div>
                        <div class="text-sm text-base-content/70">
                            Số thành viên: xx
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div class="xl:col-span-2 card bg-base-100 shadow">
            <div class="card-body">
                <div class="flex items-center justify-between">
                    <h2 class="card-title">Tổng số giờ theo tháng/năm</h2>
                    <div class="join">
                        <select
                            class="select select-bordered select-sm join-item"
                        >
                            <option>2025</option>
                            <option>2024</option>
                        </select>
                        <select
                            class="select select-bordered select-sm join-item"
                        >
                            <option>Tất cả</option>
                            <option>06</option>
                            <option>07</option>
                            <option>08</option>
                            <option>09</option>
                        </select>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Tháng</th>
                                <th>Giờ</th>
                                <th>Tiến độ</th>
                                <th>Ghi chú</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>06/2025</td>
                                <td>120h</td>
                                <td class="w-72">
                                    <progress
                                        class="progress progress-primary w-full"
                                        value="60"
                                        max="100"
                                    ></progress>
                                </td>
                                <td>Khởi động dự án</td>
                            </tr>
                            <tr>
                                <td>07/2025</td>
                                <td>140h</td>
                                <td>
                                    <progress
                                        class="progress progress-primary w-full"
                                        value="70"
                                        max="100"
                                    ></progress>
                                </td>
                                <td>Phát triển tính năng A</td>
                            </tr>
                            <tr>
                                <td>08/2025</td>
                                <td>100h</td>
                                <td>
                                    <progress
                                        class="progress progress-primary w-full"
                                        value="50"
                                        max="100"
                                    ></progress>
                                </td>
                                <td>Hỗ trợ kiểm thử</td>
                            </tr>
                            <tr>
                                <td>09/2025</td>
                                <td>40h</td>
                                <td>
                                    <progress
                                        class="progress progress-primary w-full"
                                        value="20"
                                        max="100"
                                    ></progress>
                                </td>
                                <td>Hoàn tất báo cáo</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="card bg-base-100 shadow">
            <div class="card-body">
                <h2 class="card-title">Phân bổ theo ngày (tuần gần nhất)</h2>
                <div class="overflow-x-auto">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Ngày</th>
                                <th>Giờ</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Th 2 (01/09)</td>
                                <td>8h</td>
                            </tr>
                            <tr>
                                <td>Th 3 (02/09)</td>
                                <td>7h</td>
                            </tr>
                            <tr>
                                <td>Th 4 (03/09)</td>
                                <td>5h</td>
                            </tr>
                            <tr>
                                <td>Th 5 (04/09)</td>
                                <td>8h</td>
                            </tr>
                            <tr>
                                <td>Th 6 (05/09)</td>
                                <td>4h</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <div class="card bg-base-100 shadow w-full">
        <div class="card-body w-full">
            <h2 class="card-title">Lịch sử báo cáo/ seminar</h2>
            <div class="grid grid-cols-1 gap-4 w-full">
                <div class="form-control w-full">
                    <div class="join w-full">
                        <input
                            aria-label="Nhắc việc"
                            class="input input-bordered join-item w-full"
                            placeholder="VD: Gửi báo cáo tuần 10"
                        />
                        <button class="btn btn-primary join-item">Thêm</button>
                    </div>
                    <div class="mt-3 w-full">
                        <div class="join join-vertical w-full">
                            <div
                                class="collapse collapse-arrow join-item border border-base-300"
                            >
                                <input type="checkbox" />
                                <div class="collapse-title text-sm font-medium">
                                    Chuẩn bị demo tính năng A
                                </div>
                                <div class="collapse-content text-sm">
                                    Deadline: 07/09 • Người review: GVHD
                                </div>
                            </div>
                            <div
                                class="collapse collapse-arrow join-item border border-base-300"
                            >
                                <input type="checkbox" />
                                <div class="collapse-title text-sm font-medium">
                                    Hoàn thiện báo cáo tháng 8
                                </div>
                                <div class="collapse-content text-sm">
                                    Nộp trước: 05/09 • Đính kèm timesheet
                                </div>
                            </div>
                            <div
                                class="collapse collapse-arrow join-item border border-base-300"
                            >
                                <input type="checkbox" />
                                <div class="collapse-title text-sm font-medium">
                                    Seminar tháng 10
                                </div>
                                <div class="collapse-content text-sm">
                                    Nộp trước: 05/09 • Đính kèm timesheet
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
