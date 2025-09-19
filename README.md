# Vue3 summary
## 1. Life cycle
🔹 Giai đoạn Khởi tạo
- beforeCreate (Options API): Chưa có data, props, chưa reactive.

- created (Options API): Reactive system sẵn sàng, có thể truy cập data, props.

- setup() (Composition API): Nơi khai báo ref, reactive, computed, methods. Thay thế cho beforeCreate + created.

🔹 Giai đoạn Mounting

- beforeMount / onBeforeMount: Virtual DOM đã tạo, DOM thật chưa render.

- mounted / onMounted: DOM thật đã render xong, có thể dùng refs, query DOM, gọi API khởi tạo.

🔹 Giai đoạn Updating

- beforeUpdate / onBeforeUpdate: Gọi trước khi DOM cập nhật, có thể xem DOM cũ.

- updated / onUpdated: DOM thật đã cập nhật, có thể kiểm tra kết quả thay đổi.

🔹 Giai đoạn Unmounting

- beforeUnmount / onBeforeUnmount: Component sắp bị gỡ, có thể cleanup listener, cancel API.

- unmounted / onUnmounted: Component đã bị gỡ khỏi DOM, giải phóng bộ nhớ xong.

### 1.1 Options/Composition API
::: mermaid
flowchart TD
    subgraph Init[Khởi tạo]
        A1[beforeCreate - Options] --> A2[created - Options]
        A2 --> A3[setup - Composition]
    end

    subgraph Mounting[Mounting]
        A3 --> B1[beforeMount - Options / onBeforeMount - Composition]
        B1 --> B2[mounted - Options / onMounted - Composition]
    end

    subgraph Updating[Updating]
        B2 --> C1[beforeUpdate - Options / onBeforeUpdate - Composition]
        C1 --> C2[updated - Options / onUpdated - Composition]
        C2 --> C1
    end

    subgraph Unmounting[Unmounting]
        B2 --> D1[beforeUnmount - Options / onBeforeUnmount - Composition]
        D1 --> D2[unmounted - Options / onUnmounted - Composition]
    end
:::

### 1.2 Options API
::: mermaid
flowchart TD
    A[beforeCreate] --> B[created]
    B --> C[beforeMount]
    C --> D[mounted]
    D --> E[beforeUpdate]
    E --> F[updated]
    F --> E
    D --> G[beforeUnmount]
    G --> H[unmounted]
:::

### 1.3 Composition API
::: mermaid
flowchart TD
    A[setup] --> B[onBeforeMount]
    B --> C[onMounted]
    C --> D[onBeforeUpdate]
    D --> E[onUpdated]
    E --> D
    C --> F[onBeforeUnmount]
    F --> G[onUnmounted]
:::

<br>
<br>

## 2. Cơ chế hoạt động
::: mermaid
flowchart TD
    %% --- Data sources ---
    subgraph Data["📦 Reactive Data Sources"]
        A1[ref  shallowRef]
        A2[reactive  shallowReactive]
        A3[readonly  shallowReadonly]
    end

    %% --- Utility APIs ---
    subgraph Utils["🛠 Utility APIs"]
        U1[toRef  toRefs  unref  isRef]
        U2[toRaw  markRaw]
        U3[isReactive  isReadonly  isProxy]
    end

    %% --- Core tracking ---
    subgraph Core["⚙️ Reactivity Core"]
        B1[Track get  → dependency collected]
        B2[Trigger set  → notify dependencies]
    end

    %% --- Effects ---
    subgraph Effects["🔄 Effects System"]
        C1[effect  effectScope  stop]
        C2[computed  customRef]
        C3[watch  watchEffect  watchPostEffect  watchSyncEffect]
    end

    %% --- Consumers ---
    subgraph Consumers["👀 Consumers"]
        D1[Template Render  vnode update]
        D2[Computed Value  cached & lazy re eval]
        D3[Watch Callback  side effects & async API calls]
    end

    %% --- Flows ---
    A1 --> U1
    A2 --> U1
    A2 --> U2
    A2 --> U3
    A3 --> U3

    A1 --> B1
    A2 --> B1
    A3 --> B1

    B1 --> C1
    B1 --> C2
    B1 --> C3

    C1 --> B2
    C2 --> B2
    C3 --> B2

    C1 --> D1
    C2 --> D2
    C3 --> D3
:::


<br>
<br>
<br>

## 3.  Vue 3 Reactivity System – Cheat Sheet

| API / Keyword       | Mục đích chính | Khi nào dùng | Ví dụ ngắn |
|----------------------|----------------|--------------|------------|
| **ref**             | Tạo reactive cho primitive hoặc object đơn lẻ (cần `.value`) | Biến số, state nhỏ, số, chuỗi | `const c = ref(0); c.value++` |
| **shallowRef**      | Ref nhưng chỉ reactive ở tầng gốc | DOM node, object lớn, không cần deep reactive | `const el = shallowRef(null)` |
| **reactive**        | Tạo reactive proxy cho object/array (không cần `.value`) | State dạng object hoặc mảng | `const s = reactive({a:1})` |
| **shallowReactive** | Reactive chỉ ở tầng gốc | Object có nested data lớn, không muốn deep tracking |  |
| **readonly**        | Proxy readonly, chặn mutation | Expose state ra ngoài mà không cho sửa | `readonly(state)` |
| **shallowReadonly** | Readonly chỉ ở tầng gốc | Giống trên nhưng nested vẫn thay đổi được |  |
| **toRef**           | Tạo ref trỏ đến 1 prop của reactive object | Khi muốn expose property riêng lẻ dưới dạng ref | `const count = toRef(state,'count')` |
| **toRefs**          | Chuyển toàn bộ property của object thành refs | Khi destructure reactive object mà vẫn muốn reactive | `const {a,b} = toRefs(state)` |
| **unref**           | Lấy `.value` nếu là ref, trả về raw nếu không | Viết code gọn gàng khi nhận ref hoặc giá trị thường | `unref(count)` |
| **isRef**           | Kiểm tra có phải ref | Debug, type guard | `isRef(x)` |
| **toRaw**           | Lấy object raw từ reactive proxy | Truyền cho thư viện ngoài, debug | `toRaw(state)` |
| **markRaw**         | Đánh dấu object để Vue bỏ qua reactive | Lưu trữ class instance, DOM node | `markRaw(new Map())` |
| **isReactive**      | Kiểm tra reactive object | Debug | `isReactive(state)` |
| **isReadonly**      | Kiểm tra readonly object | Debug | `isReadonly(x)` |
| **isProxy**         | Kiểm tra proxy reactive/readonly | Debug | `isProxy(x)` |
| **effect**          | Tạo reactive side-effect, chạy lại khi deps đổi | Core low-level API, rarely dùng trực tiếp |  |
| **effectScope**     | Gom nhóm nhiều effect, stop all dễ dàng | Lifecycle plugin/component |  |
| **stop**            | Dừng 1 effect hoặc scope | Clear resources |  |
| **computed**        | Getter reactive có cache, lazy evaluation | Dữ liệu phái sinh từ state | `const d = computed(()=>c.value*2)` |
| **customRef**       | Tạo ref tùy chỉnh với `track`/`trigger` | Debounce, throttle, logging |  |
| **watch**           | Theo dõi nguồn reactive, callback `(new,old)` | Side-effect async (API call, log, sync) | `watch(()=>state.a, (n,o)=>{})` |
| **watchEffect**     | Auto-run & auto-track, không có old/new | Quick reactive side-effect | `watchEffect(()=>console.log(state.a))` |
| **watchPostEffect** | Variant của watchEffect, chạy sau DOM update | Flush timing control |  |
| **watchSyncEffect** | Variant, chạy sync ngay lập tức | Khi cần đồng bộ gấp |  |
| **Track (get)**     | Thu thập dependency khi reactive value được đọc | Nội bộ (Vue tự làm) |  |
| **Trigger (set)**   | Notify deps khi reactive value thay đổi | Nội bộ (Vue tự làm) |  |
| **Template Render** | Render function đọc reactive state → track deps | Cập nhật DOM |  |
| **Computed Value**  | Cached & lazy re-eval | Dùng trong render hoặc logic |  |
| **Watch Callback**  | Async side-effect, cleanup với `onInvalidate` | Fetch API, timer, logging |  |

<br>
<br>

## 4. Built-in Directives Cheat Sheet


| Directive   | Syntax (short)                     | Purpose                                              | When to use                                        | Notes / Example                                                                 |
|-------------|------------------------------------|------------------------------------------------------|---------------------------------------------------|---------------------------------------------------------------------------------|
| `v-bind`    | `:attr="expr"`                     | Bind giá trị JS vào attribute / prop / class / style | Khi attribute là động (src, href, class, style, prop) | `:src="imgUrl"`  — rút gọn của `v-bind:src`                                      |
| `v-model`   | `v-model="value"`                  | Two-way binding giữa form/component và state         | Inputs, selects, custom components muốn two-way   | Custom component: `:modelValue="v" @update:modelValue="v = $event"`             |
| `v-if`      | `v-if="cond"`                      | Render/Remove DOM theo điều kiện                     | Khi cần thêm/bớt hoàn toàn node (costly render)   | `v-if` tạo/destroy nodes                                                         |
| `v-else-if` | `v-else-if="cond"`                 | Kết hợp chuỗi điều kiện với `v-if`                   | Nối nhiều điều kiện thay vì lồng `v-if`           | Phải đứng ngay sau `v-if` hoặc `v-else-if`                                      |
| `v-else`    | `v-else`                           | Phần `fallback` khi `v-if` false                     | Khi cần branch cuối cùng                          | Không có expression; phải đứng sau `v-if`/`v-else-if`                           |
| `v-show`    | `v-show="cond"`                    | Ẩn/hiện bằng `display: none` (không remove DOM)      | Khi toggle thường xuyên, giữ state DOM            | Rẻ hơn khi toggle nhưng DOM vẫn tồn tại                                          |
| `v-for`     | `v-for="(item, i) in list" :key="..."` | Lặp danh sách để render nhiều phần tử             | Render arrays hoặc objects                        | **luôn thêm `:key`** để track items                                              |
| `v-on`      | `@event="handler"`                 | Lắng nghe sự kiện DOM / custom                       | Bắt sự kiện click, input, submit, v.v.            | Modifier: `@submit.prevent`, `@keyup.enter`                                     |
| `v-text`    | `v-text="msg"`                     | Gán `textContent` (không parse HTML)                 | Khi cần set text từ variable                      | Tương đương `{{ msg }}` nhưng không render mustache                              |
| `v-html`    | `v-html="rawHtml"`                 | Gán `innerHTML` (render HTML có sẵn)                 | Chỉ dùng với nội dung tin cậy                     | **Nguy cơ XSS** nếu dữ liệu không tin cậy                                        |
| `v-pre`     | `v-pre`                            | Bỏ qua compile template trong phần tử                | Khi muốn show raw mustache hoặc tối ưu compile    | Useful cho docs/snippets                                                         |
| `v-cloak`   | `v-cloak`                          | Ẩn phần tử cho đến khi Vue compile xong              | Tránh flash của mustache trước khi mount          | CSS: `[v-cloak] { display: none }`                                               |
| `v-once`    | `v-once`                           | Render 1 lần và cache kết quả                        | Nội dung bất biến, không cần reactive             | Tiết kiệm render cho static content                                              |

---

## Quick tips
- `props` là **one-way (cha → con)**; dùng `v-model` để tạo two-way giữa component và parent.
- Dùng `v-show` cho toggle nhanh; dùng `v-if` nếu thực sự muốn remove/add DOM.
- Luôn đặt `:key` khi dùng `v-for` để tránh bug khi re-ordering.
- Tránh `v-html` trừ khi bạn đảm bảo dữ liệu an toàn.
