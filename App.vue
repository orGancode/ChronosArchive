// App.vue
<script setup>
import { onLaunch } from '@dcloudio/uni-app'
// #ifdef APP-PLUS
import { DB } from '@/services/db.js' // 仅在 App 环境下引入
// #endif

onLaunch(() => {
  console.log('App Launch')
  
  // #ifdef APP-PLUS
  // 只有在真机 App 环境下才初始化数据库
  DB.initTables().then(() => {
    console.log('SQLite Ready')
  }).catch(e => {
    console.error('SQLite Error:', e)
  })
  // #endif

  // #ifdef H5
  console.log('Running in Chrome: SQLite is skipped.')
  // #endif
})
</script>

<style>
	/*每个页面公共css */
</style>
