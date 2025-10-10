<script lang="ts">
    import { APILogout } from "$lib";

    type Student = {
        id: string;
        fullName: string;
        avatar: string;
        batch: string;
        hoursTotals: number;
        hoursThisMonth: number;
        faculty: string;
        status: string;
    };

    export let data;
    let modalInfo: HTMLDialogElement;
    let modalTimeKeeping: HTMLDialogElement;
    let modalAddAccount: HTMLDialogElement;
    let modalAddItern: HTMLDialogElement;

    let selectedStudent: Student | null = null;

    const showModalInfo = (student: Student) => {
        selectedStudent = student;
        modalInfo.showModal();
    };

    const showModalTimeKeeping = (student: Student) => {
        selectedStudent = student;
        modalTimeKeeping.showModal();
    };

    const Logout = async () => {
        await APILogout();
    };
</script>

<div class="drawer lg:drawer-open">
    <input id="my-drawer" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content">
        <div class="">
            <input
                type="radio"
                name="my_tabs"
                id="tab-dashboard"
                class="peer hidden"
                checked
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-6">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Tổng quan</h2>
                    <label
                        for="my-drawer"
                        class="btn btn-ghost btn-sm"
                        aria-label="Mở tab"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-5 h-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </label>
                </div>
                <div class="flex flex-col lg:flex-row gap-4">
                    <div class="stats shadow w-full">
                        <div class="stat">
                            <div class="stat-title">Tổng số thực tập sinh</div>
                            <div class="stat-value">
                                {data.statusActive + data.statusPause}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Đang thực tập</div>
                            <div class="stat-value text-success">
                                {data.statusActive}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Tạm ngừng</div>
                            <div class="stat-value text-warning">
                                {data.statusPause}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex flex-col gap-3">
                            <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
                                <div class="form-control">
                                    <label
                                        class="input input-bordered flex items-center gap-2 w-full"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            class="w-5 h-5 opacity-70"
                                            ><path
                                                fill-rule="evenodd"
                                                d="M10.5 3.75a6.75 6.75 0 1 0 4.21 12.036l4.252 4.253a.75.75 0 1 0 1.06-1.06l-4.253-4.252A6.75 6.75 0 0 0 10.5 3.75Zm-5.25 6.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Z"
                                                clip-rule="evenodd"
                                            /></svg
                                        >
                                        <input
                                            aria-label="Tìm kiếm thực tập sinh"
                                            type="text"
                                            class="grow"
                                            placeholder="Tìm theo tên / MSSV"
                                        />
                                    </label>
                                </div>
                                <div class="form-control">
                                    <select class="select select-bordered">
                                        <option>Đợt: Tất cả</option>
                                        {#each Array.from(new Set(data.students.map((s) => s.batch))) as i}
                                            <option>{i}</option>
                                        {/each}
                                    </select>
                                </div>
                                <div class="form-control">
                                    <select class="select select-bordered">
                                        <option>Trạng thái: Tất cả</option>
                                        <option>Đang thực tập</option>
                                        <option>Tạm ngưng</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Sinh viên</th>
                                        <th>MSSV</th>
                                        <th>Khoa</th>
                                        <th>Giờ tháng này</th>
                                        <th>Trạng thái</th>
                                        <th class="text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each data.students as i}
                                        <tr>
                                            <td>
                                                <div
                                                    class="flex items-center gap-3"
                                                >
                                                    <div class="avatar">
                                                        <div
                                                            class="mask mask-squircle w-12 h-12"
                                                        >
                                                            <img
                                                                src={i.avatar}
                                                                alt="Sinh viên"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div
                                                            class="font-medium"
                                                        >
                                                            {i.fullName}
                                                        </div>
                                                        <div
                                                            class="text-sm opacity-70"
                                                        >
                                                            Tổng: {i.hoursTotals}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{i.id}</td>
                                            <td>{i.faculty}</td>
                                            <td>{i.hoursThisMonth}</td>
                                            <td>
                                                <div
                                                    class="badge {i.status ===
                                                    'active'
                                                        ? 'badge-success'
                                                        : 'badge-warning'} whitespace-nowrap"
                                                >
                                                    {i.status}
                                                </div>
                                            </td>
                                            <td>
                                                <div
                                                    class="flex justify-end gap-2"
                                                >
                                                    <button
                                                        class="btn btn-outline btn-xs"
                                                        onclick={() =>
                                                            showModalInfo(i)}
                                                        >Xem</button
                                                    >
                                                    <button
                                                        class="btn btn-primary btn-xs"
                                                        onclick={() =>
                                                            showModalTimeKeeping(
                                                                i,
                                                            )}>Chấm công</button
                                                    >
                                                </div>
                                            </td>
                                        </tr>
                                    {/each}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
               <div class="flex justify-center">
                 <div class="join">
                    <button class="join-item btn">«</button>
                    <button class="join-item btn">Page 22</button>
                    <button class="join-item btn">»</button>
                </div>
               </div>
            </div>
            <div class="peer-checked:hidden hidden"></div>
        </div>
        <div class="">
            <input
                type="radio"
                name="my_tabs"
                id="tab-process"
                class="peer hidden"
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-4">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Tác vụ</h2>
                    <label
                        for="my-drawer"
                        class="btn btn-ghost btn-sm"
                        aria-label="Mở tab"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="w-5 h-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </label>
                </div>
                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <h2 class="card-title">Công việc nhanh</h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button class="btn btn-outline"
                                >Xuất báo cáo tháng</button
                            >
                            <button class="btn btn-outline"
                                >Xuất danh sách thực tập sinh</button
                            >
                            <button
                                class="btn btn-outline"
                                onclick={() => modalAddAccount.showModal()}
                                >Thêm tài khoản trưởng đơn vị</button
                            >
                            <button
                                class="btn btn-outline"
                                onclick={() => modalAddItern.showModal()}
                                >Thêm thực tập sinh</button
                            >
                        </div>
                    </div>
                </div>
                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <h2 class="card-title">Chấm công theo ngày</h2>
                        <div
                            class="flex flex-col md:flex-row md:items-end gap-4"
                        >
                            <div class="form-control">
                                <label class="label" for="daily-date"
                                    ><span class="label-text">Chọn ngày</span
                                    ></label
                                >
                                <input
                                    id="daily-date"
                                    type="date"
                                    class="input input-bordered"
                                    max={new Date().toISOString().slice(0, 10)}
                                    value={new Date()
                                        .toISOString()
                                        .slice(0, 10)}
                                />
                            </div>
                            <button class="btn btn-primary"
                                >Xuất danh sách</button
                            >
                        </div>
                        <div class="mt-4 overflow-x-auto">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Intern</th>
                                        <th>MSSV</th>
                                        <th>Giờ trong ngày</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each data.students as i}
                                        <tr>
                                            <td>{i.fullName}</td>
                                            <td>{i.id}</td>
                                            <td>
                                                <select
                                                    class="select select-bordered select-sm w-32"
                                                    aria-label="Giờ"
                                                >
                                                    <option>1h</option>
                                                    <option>2h</option>
                                                    <option>3h</option>
                                                    <option>4h</option>
                                                    <option>5h</option>
                                                    <option>6h</option>
                                                    <option>7h</option>
                                                    <option>8h</option>
                                                </select>
                                            </td>
                                        </tr>
                                    {/each}
                                </tbody>
                            </table>
                        </div>
                        <div class="card-actions justify-end">
                            <button class="btn btn-primary"
                                >Lưu chấm công</button
                            >
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="drawer-side">
        <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"
        ></label>
        <ul
            class="menu bg-base-200 text-base-content min-h-full w-80 p-4 h-full flex flex-col"
        >
            <li>
                <label
                    for="tab-dashboard"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-5 h-5"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                        />
                    </svg>
                    Tổng quan
                </label>
            </li>
            <li>
                <label
                    for="tab-process"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-base-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="size-6"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                        ></path>
                    </svg>
                    Tác vụ
                </label>
            </li>
            <li class="mt-auto">
                <button
                    type="button"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"
                    onclick={Logout}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        class="w-6 h-6"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
                        />
                    </svg>

                    Đăng xuất
                </button>
            </li>
        </ul>
    </div>
</div>

<!-- thông tin intern -->
<dialog class="modal" bind:this={modalInfo}>
    <div class="modal-box w-11/12 max-w-2xl">
        <h3 class="font-bold text-lg">Thông tin thực tập sinh</h3>
        <div class="mt-4 flex items-start gap-4">
            <div class="avatar">
                <div class="w-20 rounded-full">
                    <img src={selectedStudent?.avatar} alt="sinh viên" />
                </div>
            </div>
            <div class="space-y-1">
                <div class="font-semibold">
                    Tên sinh viên:{selectedStudent?.fullName}
                </div>
                <div class="text-sm">MSSV:</div>
                <div class="text-sm">Khoa: {selectedStudent?.faculty}</div>
                <div class="text-sm">Đợt: {selectedStudent?.batch}</div>
                <div class="text-sm">
                    Trạng thái: {selectedStudent?.status}
                </div>
                <div class="text-sm">
                    Tháng này: {selectedStudent?.hoursThisMonth}
                    <div class="text-sm">
                        Tổng: {selectedStudent?.hoursTotals}
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-action">
            <button class="btn btn-outline">Đánh dấu hoàn thành sớm</button>
            <form method="dialog">
                <button class="btn">Đóng</button>
            </form>
        </div>
    </div>
</dialog>
<!-- chấm công -->
<dialog class="modal" bind:this={modalTimeKeeping}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Chấm công</h3>
        <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-control">
                <label class="label" for="tk-date"
                    ><span class="label-text">Ngày</span></label
                >
                <input
                    id="tk-date"
                    type="date"
                    class="input input-bordered"
                    max={new Date().toISOString().slice(0, 10)}
                    value={new Date().toISOString().slice(0, 10)}
                />
            </div>
            <div class="form-control">
                <label class="label" for="tk-hours"
                    ><span class="label-text">Số giờ</span></label
                >
                <select id="tk-hours" class="select select-bordered">
                    {#each Array(8) as _, idx}
                        <option value={idx + 1}>{idx + 1} giờ</option>
                    {/each}
                </select>
            </div>
        </div>
        <div class="modal-action">
            <button class="btn btn-primary">Lưu</button>
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>
<!-- thêm account -->
<dialog class="modal" bind:this={modalAddAccount}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Thêm tài khoản quyền trưởng đơn vị</h3>
        <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-control">
                <label class="label" for="ah-name"
                    ><span class="label-text">Mã sinh viên</span></label
                >
                <input
                    id="ah-name"
                    type="text"
                    class="input input-bordered"
                    placeholder="VD: 123456789"
                />
            </div>
            <div class="form-control">
                <label class="label" for="ah-role"
                    ><span class="label-text">Vai trò</span></label
                >
                <select id="ah-role" class="select select-bordered">
                    <option selected>Trưởng đơn vị</option>
                </select>
            </div>
        </div>
        <div class="modal-action">
            <button class="btn btn-primary">Tạo tài khoản</button>
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>
<!-- thêm intern -->
<dialog class="modal" bind:this={modalAddItern}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Thêm thực tập sinh</h3>
        <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-control">
                <label class="label" for="ai-name"
                    ><span class="label-text">Họ và tên</span></label
                >
                <input
                    id="ai-name"
                    type="text"
                    class="input input-bordered"
                    placeholder="VD: Nguyễn Văn F"
                />
            </div>
            <div class="form-control">
                <label class="label" for="ai-code"
                    ><span class="label-text">MSSV</span></label
                >
                <input
                    id="ai-code"
                    type="text"
                    class="input input-bordered"
                    placeholder="VD: 221999"
                />
            </div>
            <div class="form-control">
                <label class="label" for="ai-year"
                    ><span class="label-text">Năm</span></label
                >
                <input
                    id="ai-year"
                    type="number"
                    min="1"
                    max="6"
                    class="input input-bordered"
                    placeholder="VD: 4"
                />
            </div>
            <div class="form-control">
                <label class="label" for="ai-faculty"
                    ><span class="label-text">Khoa</span></label
                >
                <select id="ai-faculty" class="select select-bordered">
                    <option selected>Chọn khoa</option>
                </select>
            </div>
            <div class="form-control">
                <label class="label" for="ai-batch"
                    ><span class="label-text">Đợt</span></label
                >
                <input
                    id="ai-batch"
                    type="text"
                    class="input input-bordered"
                    placeholder="VD: 2025-09"
                />
            </div>
        </div>
        <div class="modal-action">
            <button class="btn btn-primary">Tạo</button>
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>
