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
        department: string;
        status: string;
    };

    let { data } = $props();
    let modalInfo: HTMLDialogElement;
    let selectedStudent = $state<Student | null>(null);

    let keywordSearch = $state("");
    let selecteddepartment = $state("all");
    let selectedStatus = $state("all");
    let selectedFaculty = $state("all");

    const Logout = async () => {
        await APILogout();
    };

    const showModalInfo = (student: any) => {
        selectedStudent = student as Student;
        modalInfo.showModal();
    };

    const filteredInterns = $derived.by(() => {
        return data.students.filter((i) => {
            const matchKeyword =
                i.fullName
                    .toLowerCase()
                    .includes(keywordSearch.toLowerCase()) ||
                i.id.toLowerCase().includes(keywordSearch.toLowerCase());

            const matchdepartment =
                selecteddepartment === "all" ||
                i.department === selecteddepartment;
            const matchStatus =
                selectedStatus === "all" || i.status === selectedStatus;
            const matchFaculty =
                selectedFaculty === "all" || i.faculty === selectedFaculty;

            return (
                matchKeyword && matchdepartment && matchStatus && matchFaculty
            );
        });
    });
</script>

<div class="drawer lg:drawer-open">
    <input id="khoa-drawer" type="checkbox" class="drawer-toggle" />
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
                    <h2 class="text-base font-semibold">Tổng quan khoa</h2>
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
                            <div class="stat-title">Ngừng thực tập</div>
                            <div class="stat-value text-warning">
                                {data.statusPause}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Đang thực tập</div>
                            <div class="stat-value text-success">
                                {data.statusActive}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Số đơn vị</div>
                            <div class="stat-value">
                                {data.departments.length}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1">
                    <div class="card bg-base-100 shadow">
                        <div class="card-body">
                            <h2 class="card-title">Phân bổ theo đơn vị</h2>
                            <div class="overflow-x-auto">
                                <table class="table">
                                    <thead>
                                        <tr>
                                            <th>Đơn vị</th>
                                            <th>Tổng SV</th>
                                            <th>Đang TT</th>
                                            <th>Tạm ngừng</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {#each data.departments as i}
                                            <tr>
                                                <td class="">{i.fullName}</td>
                                                <td
                                                    >{data.departments
                                                        .length}</td
                                                >
                                                <td
                                                    ><span
                                                        class="badge badge-success"
                                                        >{i.activeCount}</span
                                                    ></td
                                                >
                                                <td
                                                    ><span
                                                        class="badge badge-warning"
                                                        >{i.pausedCount}</span
                                                    ></td
                                                >
                                            </tr>
                                        {/each}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex flex-col gap-3">
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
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
                                            aria-label="Tìm kiếm sinh viên"
                                            type="text"
                                            class="grow"
                                            placeholder="Tìm theo tên / MSSV"
                                            bind:value={keywordSearch}
                                        />
                                    </label>
                                </div>
                                <div class="form-control">
                                    <select
                                        class="select select-bordered"
                                        bind:value={selecteddepartment}
                                    >
                                        <option value="all">Đơn vị</option>
                                        {#each data.departments as p}
                                            <option value={p.fullName}
                                                >{p.fullName}</option
                                            >
                                        {/each}
                                    </select>
                                </div>
                                <div class="form-control">
                                    <select
                                        class="select select-bordered"
                                        bind:value={selectedStatus}
                                    >
                                        <option value="all">Trạng thái</option>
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
                                        bind:value={selectedFaculty}
                                    >
                                        <option value="all">Khoa</option>
                                        <option value="Công nghệ thông tin"
                                            >Công nghệ thông tin</option
                                        >
                                        <option value="Điện tử - cơ điện"
                                            >Điện tử - cơ điện</option
                                        >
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
                                        <th>Đơn vị</th>
                                        <th>Tổng giờ</th>
                                        <th>Trạng thái</th>
                                        <th class="text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each filteredInterns as p}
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
                                                                src={p.avatar}
                                                                alt="sinh viên"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div
                                                            class="font-medium"
                                                        >
                                                            {p.fullName}
                                                        </div>
                                                        <div
                                                            class="text-sm opacity-70"
                                                        >
                                                            Tổng: {p.hoursTotals}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{p.id}</td>
                                            <td>{p.faculty}</td>
                                            <td>{p.department}</td>
                                            <td>{p.hoursTotals}</td>
                                            <td>
                                                {#if p.status === "active"}
                                                    <div
                                                        class="badge badge-success whitespace-nowrap"
                                                    >
                                                        Đang thực tập
                                                    </div>
                                                {:else}
                                                    <div
                                                        class="badge badge-warning whitespace-nowrap"
                                                    >
                                                        Đã ngừng
                                                    </div>
                                                {/if}
                                            </td>
                                            <td>
                                                <div
                                                    class="flex justify-end gap-2"
                                                >
                                                    <button
                                                        class="btn btn-outline btn-xs"
                                                        onclick={() =>
                                                            showModalInfo(p)}
                                                        >Xem</button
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
                    <h2 class="text-base font-semibold">Báo cáo & Thống kê</h2>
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
                                >Xuất báo cáo toàn khoa</button
                            >
                            <button class="btn btn-outline"
                                >Xuất danh sách theo đơn vị</button>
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
                class="peer hidden" checked
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-6">
               <div class="card bg-base-100 shadow">
                    <div class="card-body">
                        <div class="flex items-center justify-between w-full">
                            <div class="flex items-center gap-2">
                                <button class="btn btn-outline"
                                    >Xác nhận tất cả</button
                                >
                                <button class="btn btn-primary">Lưu</button>
                            </div>
                        </div>

                        <div class="overflow-x-auto mt-4">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Sinh viên</th>
                                        <th>MSSV</th>
                                        <th>Khoa</th>
                                        <th>Đơn vị</th>
                                        <th>Năm</th>
                                        <th class="text-right">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each filteredInterns as p}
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
                                                                src={p.avatar}
                                                                alt="sinh viên"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div
                                                            class="font-medium"
                                                        >
                                                            {p.fullName}
                                                        </div>
                                                        <div
                                                            class="text-sm opacity-70"
                                                        >
                                                            Tổng: {p.hoursTotals}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{p.id}</td>
                                            <td>{p.faculty}</td>
                                            <td>{p.department}</td>
                                            <td
                                                >{p.batch
                                                    ? p.batch.slice(0, 4)
                                                    : ""}</td
                                            >
                                            <td>
                                                <div
                                                    class="flex justify-end gap-2"
                                                >
                                                    <button
                                                        class="btn btn-outline btn-xs"
                                                        onclick={() =>
                                                            showModalInfo(p)}
                                                        >Xem</button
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
                    Xác nhận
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
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 
                           01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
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
        {#if selectedStudent}
            <div class="mt-4 flex items-start gap-4">
                <div class="avatar">
                    <div class="w-20 rounded-full">
                        <img src={selectedStudent.avatar} alt="sinh viên" />
                    </div>
                </div>
                <div class="space-y-1">
                    <div class="font-semibold">{selectedStudent.fullName}</div>
                    <div class="text-sm">
                        MSSV: {selectedStudent.id}
                    </div>
                    <div class="text-sm">
                        Khoa: {selectedStudent.faculty}
                    </div>
                    <div class="text-sm opacity-70">
                        Đợt: {selectedStudent.batch}
                    </div>
                    <div class="text-sm opacity-70">
                        Đơn vị: {selectedStudent.department}
                    </div>
                    <div class="text-sm">
                        Trạng thái:
                        {#if selectedStudent.status === "active"}
                            <span class="badge badge-success"
                                >Đang thực tập</span
                            >
                        {:else}
                            <span class="badge badge-warning">Đã ngừng</span>
                        {/if}
                    </div>
                    <div class="text-sm">
                        Tháng này: <b>{selectedStudent.hoursThisMonth}h</b> •
                        Tổng: <b>{selectedStudent.hoursTotals}h</b>
                    </div>
                </div>
            </div>
        {/if}
        <div class="modal-action">
            <form method="dialog">
                <button class="btn">Đóng</button>
            </form>
        </div>
    </div>
</dialog>
