<script lang="ts">
    import { Logout, StudentIdGroup, apiSuccessFalse, apiErrorMessStore } from "$lib";
    import { AddSeminar, type AddSeminarRequest } from "./api";
    import { onMount } from "svelte";

    type MonthlyItem = { month: string | number; hours: number };
    type TimeSheetItem = { day: string | Date; hours: number };
    type ReportItem = { title: string; note?: string };
    type Advisor = { fullName?: string; faculty?: string; phoneNumber?: string };

    type PageData = {
        monthlySummary?: MonthlyItem[];
        timeSheet?: TimeSheetItem[];
        report?: ReportItem[];
        hoursTotals?: number;
        daysTotals?: number;
        status?: string;
        advisor?: Advisor | null;
        faculty?: string;
        department?: string;
        batch?: string;
        project?: string;
        error?: string;
    };

    let { data } = $props() as { data: PageData };

    let studentIds = $state<string[]>([""]);
    let modalSeminar: HTMLDialogElement;

    let seminarForm = $state<Omit<AddSeminarRequest, 'studentCodeGroup'>>({
        title: "",
        note: "",
        date: ""
    });

    let isFormValid = $derived(
        seminarForm.title.trim().length > 3 && 
        seminarForm.date !== ""
    );

    onMount(() => {
		if (data.error) {
			apiErrorMessStore.set({
				mess: data.error,
				time: Date.now(),
			});
		}
	});

    const formatDate = (dateOld: string | Date) => {
        const date = new Date(dateOld);
        return date.toLocaleDateString("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
        });
    };

    const handleLogout = async () => await Logout();

    const handleAddSeminar = async () => {
        const response = await AddSeminar({
            ...seminarForm,
            studentCodeGroup: studentIds.filter(id => id.trim() !== ""),
        });
        
        if (response.success) {
            modalSeminar.close();
            seminarForm = { title: "", note: "", date: "" };
            studentIds = [""];
        }
    };
</script>

<div class="navbar bg-base-100 shadow-sm">
    <div class="flex-1">
        <a href="/" class="btn btn-ghost text-xl">Lac Hong university</a>
    </div>
    <div class="flex-none">
        <button class="text-error hover:cursor-pointer" onclick={handleLogout}
            >Đăng xuất</button
        >
    </div>
</div>

<div class="p-4 space-y-6">
    <div class="flex flex-col gap-4 lg:flex-row">
        <div class="stats stats-vertical lg:stats-horizontal shadow w-full">
            <div class="stat">
                <div class="stat-title">Tổng giờ đã thực tập</div>
                <div class="stat-value">{data.hoursTotals}</div>
                <div class="stat-desc">
                    còn {Math.max(0, 700 - (data.hoursTotals || 0))} giờ
                </div>
            </div>
            <div class="stat">
                <div class="stat-title">Tháng này</div>
                <div class="stat-value">{data.hoursTotals}</div>
                <div class="stat-desc">Giờ</div>
            </div>
            <div class="stat">
                <div class="stat-title">Số ngày đã đi</div>
                <div class="stat-value">{data.daysTotals}</div>
                <div class="stat-desc">Trong 6 tháng gần nhất</div>
            </div>
        </div>
        <div class="card bg-base-100 shadow w-full">
            <div class="card-body">
                <div class="flex items-center justify-between">
                    <h2 class="card-title">Trạng thái thực tập</h2>
                    <div class="badge badge-success badge-lg">
                        {data.status}
                    </div>
                </div>
                <progress
                    class="progress progress-primary w-full"
                    value={data.hoursTotals}
                    max="700"
                ></progress>
                <div class="text-xs text-base-content/60">
                    Hoàn thành: {(
                        ((data.hoursTotals || 0) / 700) *
                        100
                    ).toFixed(1)}%
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="card bg-base-100 shadow">
            <div class="card-body">
                <h2 class="card-title">Giảng viên hướng dẫn</h2>
                <div class="flex items-center gap-4">
                    <div>
                        <div class="font-semibold">
                            {data.advisor?.fullName}
                        </div>
                        <div class="text-sm text-base-content/70">
                            {data.advisor?.faculty}
                        </div>
                        <div class="text-sm text-base-content/70">
                            {data.advisor?.phoneNumber}
                        </div>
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
                            Khoa: {data.faculty} - {data.department}
                        </div>
                        <div class="text-sm text-base-content/70">
                            Đợt thực tập: {data.batch}
                        </div>
                        <div class="text-sm text-base-content/70">
                            Dự án: {data.project}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div class="card bg-base-100 shadow">
            <div class="card-body">
                <div class="flex items-center justify-between">
                    <h2 class="card-title">Tổng số giờ theo tháng/năm</h2>
                </div>
                {#if data.monthlySummary}
                    <div class="overflow-x-auto">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Tháng</th>
                                    <th>Giờ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {#each data.monthlySummary ?? [] as i}
                                    <tr>
                                        <td>{i.month}</td>
                                        <td>{i.hours}</td>
                                    </tr>
                                {/each}
                            </tbody>
                        </table>
                    </div>
                {/if}
            </div>
        </div>
        <div class="card bg-base-100 shadow">
            <div class="card-body">
                <h2 class="card-title">Phân bổ theo ngày (tuần gần nhất)</h2>
                {#if data.timeSheet}
                    <div class="overflow-x-auto">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Ngày</th>
                                    <th>Giờ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {#each data.timeSheet ?? [] as i}
                                    <tr>
                                        <td>{formatDate(i.day)}</td>
                                        <td>{i.hours}</td>
                                    </tr>
                                {/each}
                            </tbody>
                        </table>
                    </div>
                {/if}
            </div>
        </div>
    </div>

    <div class="card bg-base-100 shadow w-full">
        <div class="card-body w-full">
            <div class="flex items-center justify-between w-full">
                <h2 class="card-title">Lịch sử báo cáo/ seminar</h2>
                <button
                    class="btn btn-primary btn-sm"
                    onclick={() => modalSeminar.showModal()}
                    >Đăng ký seminar</button
                >
            </div>
            <div class="grid grid-cols-1 gap-4 w-full">
                <div class="form-control w-full">
                    <div class="mt-3 w-full">
                        <div class="join join-vertical w-full">
                            {#each data.report ?? [] as i}
                                <div
                                    class="collapse collapse-arrow join-item border border-base-300"
                                >
                                    <input type="checkbox" />
                                    <div
                                        class="collapse-title text-sm font-medium"
                                    >
                                        {i.title}
                                    </div>
                                    <div class="collapse-content text-sm">
                                        {i.note}
                                    </div>
                                </div>
                            {/each}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<dialog id="my_modal_1" class="modal" bind:this={modalSeminar}>
    <div class="modal-box">
        <h3 class="text-lg font-bold">Đăng ký seminar</h3>

        {#if $apiSuccessFalse}
            <p class="text-center text-error">{$apiSuccessFalse}</p>
        {/if}

        <div class="mt-2 space-y-4">
            <label class="floating-label w-full block">
                <span>Tên seminar</span>
                <input
                    type="text"
                    placeholder="Tên seminar (tối thiểu 3 ký tự)"
                    class="input input-md w-full"
                    bind:value={seminarForm.title}
                    required
                />
            </label>

            <label class="floating-label w-full block">
                <span>Ghi chú</span>
                <textarea
                    placeholder="Ghi chú về seminar"
                    class="textarea textarea-bordered w-full"
                    bind:value={seminarForm.note}
                    rows="3"
                    required
                ></textarea>
            </label>

            <div class="form-control">
                <input
                    type="date"
                    class="input input-bordered w-full"
                    bind:value={seminarForm.date}
                    required
                />
            </div>

            <StudentIdGroup
                bind:studentIds
                label="Mã sinh viên thành viên nhóm (không cần thêm mã của bạn)"
                placeholder="Mã sinh viên thành viên nhóm"
            />
        </div>
        <div class="modal-action ">
            <button
                class="btn btn-primary"
                onclick={handleAddSeminar}
                disabled={!isFormValid}
            >
                Gửi
            </button>
            <button class="btn" onclick={() => modalSeminar.close()}
                >Đóng</button
            >
        </div>
    </div>
</dialog>
