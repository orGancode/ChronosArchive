# 再不来 (zaibuzai) 项目编程规范

> 本规范专为 AI 辅助开发设计，确保代码质量、可维护性和团队协作效率。

## 📋 目录

- [项目结构规范](#项目结构规范)
- [代码风格规范](#代码风格规范)
- [命名规范](#命名规范)
- [注释规范](#注释规范)
- [组件开发规范](#组件开发规范)
- [状态管理规范](#状态管理规范)
- [API 调用规范](#api-调用规范)
- [错误处理规范](#错误处理规范)
- [性能优化规范](#性能优化规范)
- [AI 辅助开发特别规范](#ai-辅助开发特别规范)

---

## 项目结构规范

### 目录结构

```
zaibuzai/
├── pages/              # 页面目录
│   └── index/         # 首页
│       └── index.vue
├── components/         # 公共组件
│   ├── base/         # 基础组件
│   └── business/     # 业务组件
├── services/          # 服务层
│   ├── api.js        # API 接口
│   ├── db.js         # 数据库服务
│   └── storage.js    # 本地存储
├── stores/            # Pinia 状态管理
│   ├── user.js
│   └── app.js
├── utils/             # 工具函数
│   ├── date.js
│   └── validate.js
├── composables/       # 组合式函数
│   └── useClock.js
├── static/           # 静态资源
├── styles/           # 全局样式
│   ├── variables.scss
│   └── mixins.scss
├── docs/             # 文档
└── types/            # TypeScript 类型定义（如使用 TS）
```

### 文件命名规则

- **页面文件**: 使用小写字母和连字符，如 `user-profile.vue`
- **组件文件**: 使用大驼峰命名，如 `UserProfile.vue`
- **工具文件**: 使用小写字母和连字符，如 `date-format.js`
- **服务文件**: 使用小写字母和连字符，如 `api-service.js`

---

## 代码风格规范

### 基本原则

1. **使用 Vue 3 Composition API** (`<script setup>`)
2. **优先使用 TypeScript**（如项目支持）
3. **遵循 ESLint 和 Prettier 配置**
4. **保持代码简洁，避免过度设计**

### Vue 组件结构

```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup>
// 1. 导入依赖
import { ref, computed, onMounted } from 'vue'

// 2. Props 定义
const props = defineProps({
  // ...
})

// 3. Emits 定义
const emit = defineEmits(['update:modelValue'])

// 4. 响应式数据
const count = ref(0)

// 5. 计算属性
const doubleCount = computed(() => count.value * 2)

// 6. 方法
const increment = () => {
  count.value++
}

// 7. 生命周期钩子
onMounted(() => {
  // ...
})

// 8. 暴露给父组件的方法
defineExpose({
  increment
})
</script>

<style scoped>
/* 样式内容 */
</style>
```

### 代码格式化

- **缩进**: 2 空格
- **分号**: 不使用
- **引号**: 优先使用单引号
- **尾随逗号**: 多行对象/数组必须使用

```javascript
// ✅ 推荐
const user = {
  name: '张三',
  age: 25,
}

// ❌ 不推荐
const user = {
  name: "张三",
  age: 25
};
```

---

## 命名规范

### 变量命名

```javascript
// ✅ 推荐：使用有意义的名称
const currentTime = ref('00:00')
const shichenProgress = ref(0)

// ❌ 不推荐：使用缩写或无意义名称
const t = ref('00:00')
const p = ref(0)
```

### 函数命名

```javascript
// ✅ 推荐：动词开头，清晰表达意图
const updateTime = () => { }
const getUserInfo = () => { }
const validateForm = () => { }

// ❌ 不推荐
const time = () => { }
const info = () => { }
```

### 常量命名

```javascript
// ✅ 推荐：全大写，下划线分隔
const DB_NAME = 'zaibuzai_db'
const API_BASE_URL = 'https://api.example.com'
const MAX_RETRY_COUNT = 3

// ❌ 不推荐
const dbName = 'zaibuzai_db'
const apiBaseUrl = 'https://api.example.com'
```

### 组件命名

```javascript
// ✅ 推荐：大驼峰命名
<TimeClock />
<UserProfile />
<BottomCard />

// ❌ 不推荐
<time-clock />
<user_profile />
```

---

## 注释规范

### 文件头注释

```javascript
/**
 * db.js - 本地 SQLite 数据库服务
 * 包含：初始化、建表、增删改查通用封装
 * 
 * @author AI Assistant
 * @created 2024-01-16
 */
```

### 函数注释

```javascript
/**
 * 打开数据库连接
 * @returns {Promise<void>} 返回 Promise，成功时 resolve
 */
open() {
  return new Promise((resolve, reject) => {
    // ...
  })
}

/**
 * 执行 SQL 查询
 * @param {string} sql - SQL 语句
 * @param {Array} values - 参数值数组
 * @returns {Promise<Array>} 返回查询结果数组
 */
query(sql, values = []) {
  // ...
}
```

### 复杂逻辑注释

```javascript
// 根据时间动态计算背景色（赛博禅意配色）
const themeStyle = computed(() => {
  const hour = new Date().getHours()
  // 夜间：深紫 (19:00 - 05:00)
  if (hour >= 19 || hour < 5) {
    return '--bg-color: #0a0a0c; --accent-color: #4a148c;'
  }
  // 日间：宣纸白+朱砂红
  return '--bg-color: #f0f2f5; --accent-color: #c04851;'
})
```

### TODO 注释

```javascript
// TODO: 接入 getShikongData 函数计算时辰进度
// FIXME: 修复 iOS 端的兼容性问题
// NOTE: 这里需要优化性能
```

---

## 组件开发规范

### 组件设计原则

1. **单一职责**: 每个组件只做一件事
2. **可复用性**: 通过 props 和 slots 提高复用性
3. **可测试性**: 组件逻辑应易于测试

### Props 定义

```javascript
const props = defineProps({
  // 基础类型
  title: {
    type: String,
    required: true,
  },
  // 默认值
  count: {
    type: Number,
    default: 0,
  },
  // 自定义验证
  email: {
    type: String,
    validator: (value) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    },
  },
})
```

### Emits 定义

```javascript
const emit = defineEmits({
  // 无验证
  'update:modelValue': null,
  // 带验证
  'submit': (payload) => {
    if (!payload.email) {
      console.warn('submit payload.email is required')
      return false
    }
    return true
  },
})
```

### 组件通信

```javascript
// 父传子：使用 props
<ChildComponent :title="pageTitle" />

// 子传父：使用 emit
const handleClick = () => {
  emit('click', { id: 1, name: 'test' })
}

// 跨组件：使用 provide/inject
// 父组件
provide('theme', 'dark')

// 子组件
const theme = inject('theme')
```

---

## 状态管理规范

### Store 结构

```javascript
// stores/user.js
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: '',
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.userInfo?.name || 'Guest',
  },
  
  actions: {
    async login(credentials) {
      try {
        const res = await api.login(credentials)
        this.token = res.token
        this.userInfo = res.user
        return res
      } catch (error) {
        console.error('Login failed:', error)
        throw error
      }
    },
    
    logout() {
      this.token = ''
      this.userInfo = null
    },
  },
})
```

### Store 使用

```javascript
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 访问 state
console.log(userStore.token)

// 访问 getters
console.log(userStore.isLoggedIn)

// 调用 actions
await userStore.login({ username, password })
```

---

## API 调用规范

### API 服务封装

```javascript
// services/api.js
import { ref } from 'vue'

const BASE_URL = 'https://api.example.com'

// 请求拦截器
const request = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Content-Type': 'application/json',
        ...options.header,
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          reject(new Error(res.data.message || '请求失败'))
        }
      },
      fail: (err) => {
        reject(err)
      },
    })
  })
}

// API 方法
export const api = {
  // 用户相关
  login: (data) => request({ url: '/login', method: 'POST', data }),
  getUserInfo: () => request({ url: '/user/info' }),
  
  // 易经相关
  getGua: (date) => request({ url: '/gua', data: { date } }),
}
```

### API 调用示例

```javascript
import { api } from '@/services/api'

const loadData = async () => {
  try {
    const data = await api.getGua(new Date())
    guaName.value = data.name
  } catch (error) {
    console.error('加载卦象失败:', error)
    uni.showToast({
      title: '加载失败',
      icon: 'none',
    })
  }
}
```

---

## 错误处理规范

### 统一错误处理

```javascript
// utils/error-handler.js
export const handleError = (error) => {
  console.error('Error:', error)
  
  // 网络错误
  if (error.errMsg && error.errMsg.includes('network')) {
    uni.showToast({
      title: '网络连接失败',
      icon: 'none',
    })
    return
  }
  
  // 业务错误
  if (error.message) {
    uni.showToast({
      title: error.message,
      icon: 'none',
    })
    return
  }
  
  // 未知错误
  uni.showToast({
    title: '操作失败，请重试',
    icon: 'none',
  })
}
```

### 异步错误处理

```javascript
// ✅ 推荐：使用 try-catch
const submitForm = async () => {
  try {
    loading.value = true
    await api.submit(formData.value)
    uni.showToast({ title: '提交成功' })
  } catch (error) {
    handleError(error)
  } finally {
    loading.value = false
  }
}

// ✅ 推荐：使用 .catch()
const loadData = () => {
  api.getData()
    .then(data => {
      list.value = data
    })
    .catch(error => {
      handleError(error)
    })
}
```

---

## 性能优化规范

### 响应式数据优化

```javascript
// ✅ 推荐：使用 shallowRef 优化大型对象
const largeData = shallowRef({ /* 大量数据 */ })

// ✅ 推荐：使用 computed 缓存计算结果
const filteredList = computed(() => {
  return list.value.filter(item => item.active)
})

// ❌ 不推荐：在模板中使用复杂表达式
<template>
  <!-- ❌ -->
  <view>{{ list.filter(item => item.active).map(item => item.name).join(', ') }}</view>
  
  <!-- ✅ -->
  <view>{{ activeNames }}</view>
</template>
```

### 列表渲染优化

```vue
<template>
  <!-- ✅ 推荐：使用 key -->
  <view v-for="item in list" :key="item.id">
    {{ item.name }}
  </view>
  
  <!-- ✅ 推荐：使用虚拟滚动（长列表） -->
  <scroll-view scroll-y>
    <view v-for="item in largeList" :key="item.id">
      {{ item.name }}
    </view>
  </scroll-view>
</template>
```

### 图片优化

```vue
<template>
  <!-- ✅ 推荐：使用懒加载 -->
  <image 
    :src="item.image" 
    mode="aspectFill" 
    lazy-load
  />
  
  <!-- ✅ 推荐：使用合适的 mode -->
  <image 
    :src="avatar" 
    mode="aspectFill" 
    class="avatar"
  />
</template>
```

---

## AI 辅助开发特别规范

### AI 代码生成要求

1. **完整代码**: AI 生成的代码必须完整，不能有占位符
2. **注释清晰**: 关键逻辑必须有中文注释
3. **错误处理**: 必须包含适当的错误处理
4. **类型安全**: 尽可能使用 TypeScript 或 JSDoc

### AI 代码审查清单

- [ ] 代码符合项目命名规范
- [ ] 包含必要的注释
- [ ] 有适当的错误处理
- [ ] 遵循 Vue 3 最佳实践
- [ ] 性能优化考虑
- [ ] 兼容性考虑（uni-app 多端）
- [ ] 代码可读性和可维护性

### AI 提示词模板

```markdown
请为 zaibuzai 项目创建一个 [组件/功能/页面]，要求：

1. 使用 Vue 3 Composition API (<script setup>)
2. 遵循项目编程规范
3. 包含完整的错误处理
4. 添加必要的中文注释
5. 考虑性能优化
6. 确保多端兼容性

功能描述：
[详细描述功能需求]

技术要求：
- 使用 Pinia 进行状态管理
- 使用 uni-app API
- 响应式设计
```

### AI 代码修改规范

```markdown
请修改以下代码，要求：

1. 保持原有功能不变
2. 优化代码结构和性能
3. 添加必要的注释
4. 修复潜在问题
5. 遵循项目编程规范

原代码：
[粘贴代码]

修改目标：
[描述修改目标]
```

---

## Git 提交规范

### 提交信息格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type 类型

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建/工具相关

### 示例

```bash
feat(clock): 添加时辰进度显示功能

- 实现时辰计算逻辑
- 添加进度条动画
- 优化性能

Closes #123
```

---

## 附录

### 推荐工具

- **代码格式化**: Prettier
- **代码检查**: ESLint
- **Git 提交规范**: Commitlint
- **API 文档**: Swagger/OpenAPI

### 参考资源

- [Vue 3 官方文档](https://cn.vuejs.org/)
- [uni-app 官方文档](https://uniapp.dcloud.net.cn/)
- [Pinia 官方文档](https://pinia.vuejs.org/zh/)
- [JavaScript 编码规范](https://github.com/airbnb/javascript)

---

**最后更新**: 2024-01-16  
**维护者**: AI Assistant