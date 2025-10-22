<script lang="ts">
    import { APILogout } from "$lib";
    let { data } = $props();
    const Logout = async () => {
        await APILogout();
    };

    let studentIds = $state<string[]>([""]);
    let modalSeminar: HTMLDialogElement;

    const formatDate = (dateOld: Date) => {
        const date = new Date(dateOld);
        return date.toLocaleDateString("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
        });
    };

    const formatMoth = (monthOld: Date) => {
        const date = new Date(monthOld);
        return date.toLocaleDateString("vi-VN", {
            month: "2-digit",
            year: "numeric",
        });
    };

    function handleInput(index: number, event: Event) {
        const target = event.target as HTMLInputElement;
        const value = target.value.replace(/\D/g, "");
        studentIds[index] = value.slice(0, 9);
        if (value.length === 9 && index === studentIds.length - 1) {
            studentIds.push("");
        }
    }

    function removeStudentId(index: number) {
        if (studentIds.length > 1) {
            studentIds.splice(index, 1);
        }
    }
</script>

<div class="navbar bg-base-100 shadow-sm">
    <div class="flex-1">
        <a href="/" class="btn btn-ghost text-xl">Lac Hong university</a>
    </div>
    <div class="flex-none">
        <button class="text-error hover:cursor-pointer" onclick={Logout}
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
                <div class="stat-desc">còn {700 - data.hoursTotals} giờ</div>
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
                    Hoàn thành: {((data.hoursTotals / 700) * 100).toFixed(1)}%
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
                            {data.advisor.faculty}
                        </div>
                        <div class="text-sm text-base-content/70">
                            {data.advisor.phoneNumber}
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
                <div class="overflow-x-auto">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Tháng</th>
                                <th>Giờ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each data.monthlySummary as i}
                                <tr>
                                    <td>{formatMoth((i as any).month ?? i)}</td>
                                    <td>{i.hours}</td>
                                </tr>
                            {/each}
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
                            {#each data.timesheet as i}
                                <tr>
                                    <td>{formatDate(i.day)}</td>
                                    <td>{i.hours}</td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <div class="card bg-base-100 shadow w-full">
        <div class="card-body w-full">
            <div class="flex items-center justify-between w-full">
                <h2 class="card-title">Lịch sử báo cáo/ seminar</h2>
                <button class="btn btn-primary btn-sm" onclick={() => modalSeminar.showModal()}>Đăng ký seminar</button>
            </div>
            <div class="grid grid-cols-1 gap-4 w-full">
                <div class="form-control w-full">
                    <div class="mt-3 w-full">
                        <div class="join join-vertical w-full">
                            {#each data.report as i}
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
        <h3 class="text-lg font-bold">Thêm seminar</h3>
        <div class="mt-2 space-y-2">
            <label class="floating-label w-full block">
                <span>Tên seminar</span>
                <input
                    type="text"
                    placeholder="tên seminar"
                    class="input input-md w-full"
                    required
                />
            </label>
            <div class="form-control">
                <input
                    type="date"
                    class="input input-bordered w-full"
                    required
                />
            </div>
            <div class="form-control">
                <div class="label">
                    <span class="label-text pb-2">Mã sinh viên nhóm</span>
                </div>
                <div class="space-y-2">
                    {#each studentIds as id, index}
                        <div class="flex gap-2">
                            <input
                                type="text"
                                inputmode="numeric"
                                placeholder="123456789"
                                class="input input-bordered w-full"
                                bind:value={studentIds[index]}
                                oninput={(e) => handleInput(index, e)}
                                maxlength="9"
                                required
                            />
                            {#if studentIds.length > 1}
                                <button
                                    type="button"
                                    class="btn btn-square btn-outline btn-error"
                                    onclick={() => removeStudentId(index)}
                                    aria-label="aa"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        class="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            {/if}
                        </div>
                    {/each}
                </div>
            </div>
        </div>

        <div class="modal-action">
            <form method="dialog">
                <button class="btn btn-primary">Gửi</button>
                <button class="btn">Đóng</button>
            </form>
        </div>
    </div>
</dialog>
