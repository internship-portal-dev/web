<script lang="ts">
    import { APILogout, StudentIdGroup } from "$lib";
    import type { Student } from "./+page.server";
    import { APITiepNhan, type NewIntern } from "./api";

    let { data } = $props();

    let modalInfo: HTMLDialogElement;
    let modalTimeKeeping: HTMLDialogElement;
    let modalAddAccount: HTMLDialogElement;
    let modalAddItern: HTMLDialogElement;

    let keywordSearch = $state("");
    let selectedBatch = $state("all");
    let selectedStatus = $state("all");
    let selectedPosition = $state("all");

    let selectedStudent = $state<Student | null>(null);
    let supervisorStudentIds = $state<string[]>([""]);

    let newInterns = $state<NewIntern[]>([]);

    const filteredInterns = $derived.by(() => {
        return data.students.filter((i) => {
            const matchKeyword =
                i.fullName
                    .toLowerCase()
                    .includes(keywordSearch.toLowerCase()) ||
                i.studentCode
                    .toLowerCase()
                    .includes(keywordSearch.toLowerCase());

            const matchBatch =
                selectedBatch === "all" || i.batch === selectedBatch;
            const matchStatus =
                selectedStatus === "all" || i.status === selectedStatus;
            const matchPosition =
                selectedPosition === "all" || i.position === selectedPosition;

            return matchKeyword && matchBatch && matchStatus && matchPosition;
        });
    });

    const showModalInfo = (student: Student) => {
        selectedStudent = student;
        modalInfo.showModal();
    };

    const showModalTimeKeeping = (student: Student) => {
        selectedStudent = student;
        modalTimeKeeping.showModal();
    };

    const isBtnAddAccount = $derived(supervisorStudentIds.length > 1);

    const Logout = async () =>  await APILogout();

    const TiepNhan = async () => newInterns = await APITiepNhan()
</script>

<div class="drawer lg:drawer-open">
    <input id="donvi-drawer" type="checkbox" class="drawer-toggle" />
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
                                            bind:value={keywordSearch}
                                            aria-label="Tìm kiếm thực tập sinh"
                                            type="text"
                                            class="grow"
                                            placeholder="Tìm theo tên / MSSV"
                                        />
                                    </label>
                                </div>
                                <div class="form-control">
                                    <select
                                        class="select select-bordered"
                                        bind:value={selectedStatus}
                                    >
                                        <option value="all"
                                            >Trạng thái: Tất cả</option
                                        >
                                        <option value="active"
                                            >Đang thực tập</option
                                        >
                                        <option value="paused">Tạm ngưng</option
                                        >
                                    </select>
                                </div>
                                <div class="form-control">
                                    <select
                                        class="select select-bordered"
                                        bind:value={selectedPosition}
                                    >
                                        <option value="all"
                                            >Vị trí: Tất cả</option
                                        >
                                        {#each Array.from(new Set(data.students.map((s) => s.position))) as i}
                                            <option>{i}</option>
                                        {/each}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Tên</th>
                                        <th>MSSV</th>
                                        <th>Lớp</th>
                                        <th>Số điện thoại</th>
                                        <th>Email</th>
                                        <th>CCCD</th>
                                        <th>Lần đầu</th>
                                        <th>Khoa</th>
                                        <th>Đơn vị</th>
                                        <th>Vị trí</th>
                                        <th>Trạng thái</th>
                                        <th class="text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each filteredInterns as i}
                                        <tr>
                                            <td>
                                                <div
                                                    class="flex items-center gap-3"
                                                >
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
                                            <td>{i.studentCode}</td>
                                            <td>{i.class}</td>
                                            <td>{i.phoneNumber}</td>
                                            <td>{i.email}</td>
                                            <td>{i.idCard}</td>
                                            <td>{i.isFirst}</td>
                                            <td>{i.faculty}</td>
                                            <td>{i.departmend}</td>
                                            <td>{i.position}</td>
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
                                                    <div
                                                        class="tooltip"
                                                        data-tip="hoàn thành sớm"
                                                    >
                                                        <button
                                                            class="btn btn-outline btn-xs"
                                                            onclick={() =>
                                                                showModalInfo(
                                                                    i,
                                                                )}
                                                            aria-label="Xem"
                                                        >
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                class="w-4 h-4"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke-width="2"
                                                                stroke="currentColor"
                                                            >
                                                                <path
                                                                    stroke-linecap="round"
                                                                    stroke-linejoin="round"
                                                                    d="M5 13l4 4L19 7"
                                                                />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                    <div
                                                        class="tooltip"
                                                        data-tip="chấm giờ"
                                                    >
                                                        <button
                                                            class="btn btn-outline btn-xs"
                                                            onclick={() =>
                                                                showModalTimeKeeping(
                                                                    i,
                                                                )}
                                                            aria-label="Chấm giờ"
                                                        >
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                class="w-4 h-4"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke-width="2"
                                                                stroke="currentColor"
                                                            >
                                                                <path
                                                                    stroke-linecap="round"
                                                                    stroke-linejoin="round"
                                                                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                                                                />
                                                            </svg>
                                                        </button>
                                                    </div>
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
                                >Thêm tài khoản giám sát</button
                            >
                        </div>
                    </div>
                </div>
                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <h2 class="card-title">Chấm giờ theo ngày</h2>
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
                                        <th>Tên</th>
                                        <th>MSSV</th>
                                        <th>Giờ trong ngày</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each data.students as i}
                                        <tr>
                                            <td>{i.fullName}</td>
                                            <td>{i.studentCode}</td>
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

        <div class="">
            <input
                type="radio"
                name="my_tabs"
                id="tab-intern"
                class="peer hidden"
                onclick={TiepNhan}
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-6">
                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex items-center justify-between w-full">
                            <div class="flex items-center gap-2">
                                <button class="btn btn-outline"
                                    >Tiếp nhận tất cả</button
                                >
                                <button class="btn btn-primary">Lưu</button>
                            </div>
                        </div>

                        <div class="overflow-x-auto mt-4">
                                <table class="table">
                                    <thead>
                                        <tr>
                                            <th>Sinh viên</th>
                                            <th>Khoa</th>
                                            <th>Đơn vị</th>
                                            <th>Vị trí</th>
                                            <th class="text-right">Hành động</th
                                            >
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {#each newInterns as p }
                                            <tr>
                                            <td>
                                                <div
                                                    class="flex items-center gap-3"
                                                >
                                                    <div>
                                                        <div
                                                            class="font-medium"
                                                        >
                                                            {p.fullName}
                                                        </div>
                                                        <div
                                                            class="text-sm opacity-70"
                                                        >
                                                            {p.studentCode}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{p.faculty}</td>
                                            <td>{p.department}</td>
                                            <td>{p.position}</td>
                                            <td>
                                                <div
                                                    class="flex justify-end gap-2"
                                                >
                                                    <button
                                                        class="btn btn-primary btn-xs"
                                                        >Tiếp nhận</button
                                                    >
                                                    <button
                                                        class="btn btn-error btn-xs"
                                                        >Từ chối</button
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
                        class="w-5 h-5"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                        />
                    </svg>
                    Tác vụ
                </label>
            </li>
            <li>
                <label
                    for="tab-intern"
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
                            d="M12 4.5v15M4.5 12h15"
                        />
                    </svg>
                    Tiếp nhận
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

<dialog class="modal" bind:this={modalInfo}>
    <div class="modal-box w-11/12 max-w-2xl">
        <h3 class="font-bold text-lg">Thông tin thực tập sinh</h3>
        <div class="mt-4 flex items-start gap-4">
            <div class="space-y-1">
                <div class="font-semibold">
                    Tên sinh viên: {selectedStudent?.fullName}
                </div>
                <div class="text-sm">MSSV: {selectedStudent?.studentCode}</div>
                <div class="text-sm">Khoa: {selectedStudent?.faculty}</div>
                <div class="text-sm">Vị trí: {selectedStudent?.position}</div>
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

<dialog class="modal" bind:this={modalTimeKeeping}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Chấm giờ</h3>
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

<dialog class="modal" bind:this={modalAddAccount}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Thêm tài khoản giám sát</h3>
        <div class="mt-4 grid grid-cols-1">
            <StudentIdGroup
                bind:studentIds={supervisorStudentIds}
                label="mã sinh viên giám sát"
                placeholder="mã sinh viên giám sát"
            />
        </div>
        <div class="modal-action">
            <button class="btn btn-primary" disabled={!isBtnAddAccount}
                >Tạo tài khoản</button
            >
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>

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
