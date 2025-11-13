<script lang="ts">
    import { logout, apiSuccessFalse } from "$lib";
    import type { Student } from "./+page";
    import {
        filterInterns,
        type InternDetail,
        exportReport,
        approveFaculty,
        type NewIntern,
        getApplicationForm,
    } from "./api";

    let { data } = $props();
    let modalInfo: HTMLDialogElement;

    let keywordSearch = $state("");
    let selecteddepartment = $state("all");
    let selectedStatus = $state("all");

    let newInterns = $state<NewIntern[]>([]);
    let selectedNewInternIds = $state<string[]>([]);

    let searchResults = $state<InternDetail[]>([]);
    let abortController: AbortController | null = null;

    function selectNewIntern(code: string) {
        if (selectedNewInternIds.includes(code)) {
            selectedNewInternIds = selectedNewInternIds.filter(
                (c) => c !== code,
            );
        } else {
            selectedNewInternIds = [...selectedNewInternIds, code];
        }
    }

    function selectAllNewInterns() {
        if (selectedNewInternIds.length === newInterns.length) {
            selectedNewInternIds = [];
        } else {
            selectedNewInternIds = newInterns.map((n) => n.studentCode);
        }
    }

    const APILogout = async () => await logout();

    const displayedStudents = $derived.by((): InternDetail[] => {
        if (
            keywordSearch.trim() ||
            selectedStatus !== "all" ||
            selecteddepartment !== "all"
        ) {
            return searchResults;
        } else {
            return data.details?.students ?? [];
        }
    });

    const departments = $derived(
        Array.from(
            new Set(
                (data.details?.students ?? []).map(
                    (s: Student) => s.department,
                ),
            ),
        ),
    );

    const debouncedSearch = (() => {
        let timeout: ReturnType<typeof setTimeout>;
        return async (keyword: string, status: string, department: string) => {
            clearTimeout(timeout);
            if (abortController) abortController.abort();
            abortController = new AbortController();

            timeout = setTimeout(async () => {
                const params: any = {
                    keyword,
                    type: "khoa",
                    pageinfo: data.details?.pageInfo ?? {
                        nextCursor: null,
                        prevCursor: null,
                        nextPage: false,
                        prevPage: false,
                    },
                };

                if (status !== "all") params.status = status;
                if (department !== "all") params.department = department;

                const result = await filterInterns(
                    params,
                    abortController!.signal,
                );
                if (result.success && result.data) {
                    searchResults = result.data.students;
                } else {
                    searchResults = [];
                }
            }, 1000);
        };
    })();

    $effect(() => {
        if (
            keywordSearch.trim() ||
            selectedStatus !== "all" ||
            selecteddepartment !== "all"
        ) {
            debouncedSearch(keywordSearch, selectedStatus, selecteddepartment);
        } else {
            searchResults = [];
        }
    });

    const handleExport = async () => {
        const blob = await exportReport();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "danh-sach-thuc-tap-sinh-khoa.xlsx";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    const handleGetApplicationForm = async () => {
        const response = await getApplicationForm();
        if (response.success) newInterns = response.data?.applicationForm || [];
        else newInterns = [];
    };

    const handleApprove = async () => {
        if (selectedNewInternIds.length === 0) return;

        const response = await approveFaculty(selectedNewInternIds);
        if (response.success) {
            await handleGetApplicationForm();
            selectedNewInternIds = [];
        }
    };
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
                            <div class="stat-title">Tổng số thực tập sinh</div>
                            <div class="stat-value">
                                {data.stats.total}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Ngừng thực tập</div>
                            <div class="stat-value text-warning">
                                {data.stats.paused}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Đang thực tập</div>
                            <div class="stat-value text-success">
                                {data.stats.active}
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
                                        {#each data.assign?.departments ?? [] as dept}
                                            <tr>
                                                <td>{dept.fullName}</td>
                                                <td>{dept.totalInterns}</td>
                                                <td>
                                                    <span
                                                        class="badge badge-success"
                                                    >
                                                        {dept.activeInterns}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span
                                                        class="badge badge-warning"
                                                    >
                                                        {dept.pausedInterns}
                                                    </span>
                                                </td>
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
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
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
                                        <option value="all"
                                            >Đơn vị: Tất cả</option
                                        >
                                        {#each departments as dept}
                                            <option value={dept}>{dept}</option>
                                        {/each}
                                    </select>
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
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each displayedStudents as student}
                                        <tr>
                                            <td>
                                                <div
                                                    class="flex items-center gap-3"
                                                >
                                                    <div>
                                                        <div
                                                            class="font-medium"
                                                        >
                                                            {student.fullName}
                                                        </div>
                                                        <div
                                                            class="text-sm opacity-70"
                                                        >
                                                            Tổng: {student.hoursTotals}h
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{student.studentCode}</td>
                                            <td>{student.class}</td>
                                            <td>{student.phoneNumber}</td>
                                            <td>{student.email}</td>
                                            <td>{student.idCard}</td>
                                            <td
                                                >{student.isFirst
                                                    ? "Có"
                                                    : "Không"}</td
                                            >
                                            <td>{student.faculty}</td>
                                            <td>{student.department}</td>
                                            <td>{student.position}</td>
                                            <td>
                                                <div
                                                    class="badge {student.status ===
                                                    'active'
                                                        ? 'badge-success'
                                                        : 'badge-warning'} whitespace-nowrap"
                                                >
                                                    {student.status === "active"
                                                        ? "Đang thực tập"
                                                        : "Tạm ngừng"}
                                                </div>
                                            </td>
                                        </tr>
                                    {/each}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div class="flex justify-center mt-4">
                    {#if data.details?.pageInfo}
                        <div class="btn-group">
                            {#if data.details.pageInfo.prevCursor}
                                <a
                                    class="btn"
                                    href={"?prev=" +
                                        encodeURIComponent(
                                            data.details.pageInfo.prevCursor,
                                        )}
                                    aria-label="Prev page">« Prev</a
                                >
                            {:else}
                                <button
                                    class="btn btn-disabled"
                                    disabled
                                    aria-label="Prev page">« Prev</button
                                >
                            {/if}
                            {#if data.details.pageInfo.nextCursor}
                                <a
                                    class="btn"
                                    href={"?next=" +
                                        encodeURIComponent(
                                            data.details.pageInfo.nextCursor,
                                        )}
                                    aria-label="Next page">Next »</a
                                >
                            {:else}
                                <button
                                    class="btn btn-disabled"
                                    disabled
                                    aria-label="Next page">Next »</button
                                >
                            {/if}
                        </div>
                    {/if}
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
                        <div class="grid grid-cols-1 md:grid-cols-1 gap-4">
                            <button
                                class="btn btn-outline"
                                onclick={handleExport}
                            >
                                Xuất báo cáo toàn khoa
                            </button>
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
                onclick={handleGetApplicationForm}
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-6">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Xác nhận</h2>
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
                        <div class="flex items-center justify-between w-full">
                            <div class="flex items-center gap-2">
                                <button
                                    class="btn btn-primary"
                                    disabled={selectedNewInternIds.length === 0}
                                    onclick={handleApprove}
                                    >Xác nhận</button
                                >
                                <button
                                    class="btn btn-error"
                                    disabled={selectedNewInternIds.length === 0}
                                    >Từ chối</button
                                >
                            </div>
                            <div class="flex items-center">
                                <div class="badge badge-primary">
                                    Đã chọn {selectedNewInternIds.length}
                                </div>
                            </div>
                        </div>

                        {#if $apiSuccessFalse}
                            <p class="text-center text-error">{$apiSuccessFalse}</p>
                        {/if}

                        <div class="overflow-x-auto mt-4">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th class="w-8">
                                            <input
                                                type="checkbox"
                                                class="checkbox"
                                                checked={selectedNewInternIds.length ===
                                                    newInterns.length &&
                                                    newInterns.length > 0}
                                                onchange={selectAllNewInterns}
                                                aria-label="Chọn tất cả"
                                            />
                                        </th>
                                        <th>Sinh viên</th>
                                        <th>Khoa</th>
                                        <th>Đơn vị</th>
                                        <th>Vị trí</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {#each newInterns as p (p.studentCode)}
                                        <tr>
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    class="checkbox"
                                                    checked={selectedNewInternIds.includes(
                                                        p.studentCode,
                                                    )}
                                                    onchange={() =>
                                                        selectNewIntern(
                                                            p.studentCode,
                                                        )}
                                                    aria-label={`Chọn ${p.fullName}`}
                                                />
                                            </td>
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
                    Xác nhận
                </label>
            </li>
            <li class="mt-auto">
                <button
                    type="button"
                    class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 text-red-600 hover:text-red-700"
                    onclick={APILogout}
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
