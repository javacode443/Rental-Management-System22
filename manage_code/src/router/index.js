	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import fangwuleixing from '@/views/fangwuleixing/list'
	import discussfangyuanxinxi from '@/views/discussfangyuanxinxi/list'
	import fangyuanxinxi from '@/views/fangyuanxinxi/list'
	import yonghu from '@/views/yonghu/list'
	import hetongxinxi from '@/views/hetongxinxi/list'
	import fangwuzulin from '@/views/fangwuzulin/list'
	import syslog from '@/views/syslog/list'
	import fangdong from '@/views/fangdong/list'
	import storeup from '@/views/storeup/list'
	import config from '@/views/config/list'
	import users from '@/views/users/list'
	import fangdongCenter from '@/views/fangdong/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/fangdongCenter',
			name: '房东个人中心',
			component: fangdongCenter
		}
		,{
			path: '/news',
			name: '公告栏',
			component: news
		}
		,{
			path: '/fangwuleixing',
			name: '房屋类型',
			component: fangwuleixing
		}
		,{
			path: '/discussfangyuanxinxi',
			name: '房源信息评论',
			component: discussfangyuanxinxi
		}
		,{
			path: '/fangyuanxinxi',
			name: '房源信息',
			component: fangyuanxinxi
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/hetongxinxi',
			name: '合同信息',
			component: hetongxinxi
		}
		,{
			path: '/fangwuzulin',
			name: '房屋租赁',
			component: fangwuzulin
		}
		,{
			path: '/syslog',
			name: '操作日志',
			component: syslog
		}
		,{
			path: '/fangdong',
			name: '房东',
			component: fangdong
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
