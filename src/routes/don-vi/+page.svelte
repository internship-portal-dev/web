<script lang="ts">
    import { logout, StudentIdGroup, apiSuccessFalse } from "$lib";
    import {
        getApplicationForm,
        type NewIntern,
        completeEarly,
        submitTimekeeping,
        filterInterns,
        exportInterns,
        addSupervisor,
        approveDepartment,
        type InternDetail,
    } from "./api";
    import { invalidateAll } from "$app/navigation";

    type PageData = {
        details?: {
            students?: InternDetail[];
            statusActive?: number;
            statusPause?: number;
            pageInfo?: {
                nextCursor?: string | null;
                prevCursor?: string | null;
                nextPage?: boolean;
                prevPage?: boolean;
            };
        };
        stats?: { total?: number; active?: number; paused?: number };
    };

    let { data }: { data: PageData } = $props();
    data = data ?? {
        details: {
            students: [],
            statusActive: 0,
            statusPause: 0,
            pageInfo: {
                nextCursor: null,
                prevCursor: null,
                nextPage: false,
                prevPage: false,
            },
        },
        stats: { total: 0, active: 0, paused: 0 },
    };

    let modalTimeKeeping: HTMLDialogElement;
    let modalAddAccount: HTMLDialogElement;
    let modalAddItern: HTMLDialogElement;
    let modalCompleteEarly: HTMLDialogElement;

    let keywordSearch = $state("");
    let selectedBatch = $state("all");
    let selectedStatus = $state("all");
    let selectedPosition = $state("all");

    let selectedStudent = $state<InternDetail | null>(null);
    let selectedCompleteStudent = $state<InternDetail | null>(null);
    let supervisorStudentIds = $state<string[]>([""]);

    let timekeepingDate = $state(new Date().toISOString().slice(0, 10));
    let timekeepingHours = $state(8);

    let dailyDate = $state(new Date().toISOString().slice(0, 10));
    let dailyHours = $state<Record<string, number>>({});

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

    const displayedInterns = $derived.by((): InternDetail[] => {
        if (
            keywordSearch.trim() ||
            selectedStatus !== "all" ||
            selectedPosition !== "all"
        ) {
            return searchResults;
        } else {
            return data.details?.students ?? [];
        }
    });

    const isBtnAddSupervisor = $derived(supervisorStudentIds.length > 1);

    const showModalTimeKeeping = (student: InternDetail) => {
        selectedStudent = student;
        modalTimeKeeping.showModal();
    };

    const showCompleteEarly = (student: InternDetail) => {
        selectedCompleteStudent = student;
        modalCompleteEarly.showModal();
    };

    const handleLogout = async () => await logout();

    const handleCompleteEarly = async () => {
        if (!selectedCompleteStudent?.studentCode) return;
        const response = await completeEarly(
            selectedCompleteStudent.studentCode,
        );
        if (response.success) modalCompleteEarly.close();
    };

    const handleTimekeeping = async () => {
        await submitTimekeeping({
            timekeepings: [
                {
                    studentCode: selectedStudent!.studentCode,
                    date: timekeepingDate,
                    hours: timekeepingHours,
                },
            ],
        });
        modalTimeKeeping.close();
    };

    const handleBulkTimekeeping = async () => {
        const timekeepings = Object.entries(dailyHours)
            .filter(([_, hours]) => hours > 0)
            .map(([studentCode, hours]) => ({
                studentCode,
                date: dailyDate,
                hours,
            }));
        if (timekeepings.length === 0) return;
        await submitTimekeeping({ timekeepings });
    };

    const debouncedSearch = (() => {
        let timeout: ReturnType<typeof setTimeout>;
        return async (keyword: string, status: string, position: string) => {
            clearTimeout(timeout);
            if (abortController) abortController.abort();
            abortController = new AbortController();
            timeout = setTimeout(async () => {
                const params: any = { keyword, type: "donvi", limit: 1000 };
                if (status !== "all") params.status = status;
                if (position !== "all") params.position = position;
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
            selectedPosition !== "all"
        ) {
            debouncedSearch(keywordSearch, selectedStatus, selectedPosition);
        } else {
            searchResults = [];
        }
    });

    const handleGetApplicationForm = async () => {
        const response = await getApplicationForm();
        if (response.success) newInterns = response.data?.applicationForm || [];
        else newInterns = [];
    };

    const handleExport = async () => {
        const blob = await exportInterns();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "danh-sach-thuc-tap-sinh-don-vi.xlsx";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    const handleAddSupervisor = async () => {
        if (supervisorStudentIds.length <= 1) return;

        const response = await addSupervisor(supervisorStudentIds);
        if (response.success) {
            modalAddAccount.close();
            supervisorStudentIds = [""];
        }
    };

    const handleApprove = async () => {
        if (selectedNewInternIds.length === 0) return;

        const response = await approveDepartment(selectedNewInternIds);
        if (response.success) {
            await handleGetApplicationForm();
            selectedNewInternIds = [];
        }
    };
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
                        for="donvi-drawer"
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
                                {(data.stats?.active ?? 0) +
                                    (data.stats?.paused ?? 0)}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Đang thực tập</div>
                            <div class="stat-value text-success">
                                {data.stats?.active}
                            </div>
                        </div>
                        <div class="stat">
                            <div class="stat-title">Tạm ngừng</div>
                            <div class="stat-value text-warning">
                                {data.stats?.paused}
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
                                        {#each Array.from(new Set((data.details?.students ?? []).map((s: InternDetail) => s.position))) as i}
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
                                    {#each displayedInterns as i}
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
                                            <td>{i.department}</td>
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
                                                            aria-label="hoàn thành sớm"
                                                            onclick={() =>
                                                                showCompleteEarly(
                                                                    i,
                                                                )}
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
                        for="donvi-drawer"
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
                            <button
                                class="btn btn-outline"
                                onclick={handleExport}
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
                                    bind:value={dailyDate}
                                />
                            </div>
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
                                    {#each data.details?.students ?? [] as i}
                                        <tr>
                                            <td>{i.fullName}</td>
                                            <td>{i.studentCode}</td>
                                            <td>
                                                <select
                                                    class="select select-bordered select-sm w-32"
                                                    aria-label="Giờ"
                                                    bind:value={
                                                        dailyHours[
                                                            i.studentCode
                                                        ]
                                                    }
                                                >
                                                    <option value={0}>0h</option
                                                    >
                                                    <option value={1}>1h</option
                                                    >
                                                    <option value={2}>2h</option
                                                    >
                                                    <option value={3}>3h</option
                                                    >
                                                    <option value={4}>4h</option
                                                    >
                                                    <option value={5}>5h</option
                                                    >
                                                    <option value={6}>6h</option
                                                    >
                                                    <option value={7}>7h</option
                                                    >
                                                    <option value={8}>8h</option
                                                    >
                                                </select>
                                            </td>
                                        </tr>
                                    {/each}
                                </tbody>
                            </table>
                        </div>
                        {#if $apiSuccessFalse}
                            <p class="text-center text-error">{$apiSuccessFalse}</p>
                        {/if}
                        <div class="card-actions justify-end">
                            <button
                                class="btn btn-primary"
                                onclick={handleBulkTimekeeping}
                                >Lưu chấm giờ</button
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
                onclick={handleGetApplicationForm}
            />
            <div class="peer-checked:flex hidden flex-col p-4 gap-6">
                <div class="flex items-center justify-between lg:hidden">
                    <h2 class="text-base font-semibold">Tiếp nhận</h2>
                    <label
                        for="donvi-drawer"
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
                                    onclick={handleApprove}>Tiếp nhận</button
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
        <label
            for="donvi-drawer"
            aria-label="close sidebar"
            class="drawer-overlay"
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
                    onclick={handleLogout}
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

<dialog class="modal" bind:this={modalTimeKeeping}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Chấm giờ</h3>
        <p class="py-4">
            <strong>{selectedStudent?.fullName}</strong>
        </p>

        <div class=" grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="form-control">
                <label class="label" for="tk-date"
                    ><span class="label-text">Ngày</span></label
                >
                <input
                    id="tk-date"
                    type="date"
                    class="input input-bordered"
                    max={new Date().toISOString().slice(0, 10)}
                    bind:value={timekeepingDate}
                />
            </div>
            <div class="form-control">
                <label class="label" for="tk-hours"
                    ><span class="label-text">Số giờ</span></label
                >
                <select
                    id="tk-hours"
                    class="select select-bordered"
                    bind:value={timekeepingHours}
                >
                    {#each Array(8) as _, idx}
                        <option value={idx + 1}>{idx + 1} giờ</option>
                    {/each}
                </select>
            </div>
        </div>
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <div class="modal-action">
            <button class="btn btn-primary" onclick={handleTimekeeping}
                >Lưu</button
            >
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>

<dialog class="modal" bind:this={modalCompleteEarly}>
    <div class="modal-box w-11/12 max-w-md">
        <h3 class="font-bold text-lg">Xác nhận hoàn thành sớm</h3>
        <p class="py-4">
            Bạn có chắc muốn đánh dấu <strong
                >{selectedCompleteStudent?.fullName}</strong
            >
            ({selectedCompleteStudent?.studentCode}) là hoàn thành sớm?
        </p>
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <div class="modal-action">
            <button class="btn btn-primary" onclick={handleCompleteEarly}
                >Hoàn thành sớm</button
            >
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>

<dialog class="modal" bind:this={modalAddAccount}>
    <div class="modal-box w-11/12 max-w-xl">
        <h3 class="font-bold text-lg">Thêm tài khoản giám sát</h3>
        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}
        <div class="mt-4 grid grid-cols-1">
            <StudentIdGroup
                bind:studentIds={supervisorStudentIds}
                label="mã sinh viên giám sát"
                placeholder="mã sinh viên giám sát"
            />
        </div>
        <div class="modal-action">
            <button
                class="btn btn-primary"
                disabled={!isBtnAddSupervisor}
                onclick={handleAddSupervisor}>Thêm giám sát</button
            >
            <form method="dialog">
                <button class="btn">Hủy</button>
            </form>
        </div>
    </div>
</dialog>

<!-- <dialog class="modal" bind:this={modalAddItern}>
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
</dialog> -->
