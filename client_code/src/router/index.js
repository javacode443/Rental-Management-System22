import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import fangdongList from '@/views/pages/fangdong/list'
import fangdongDetail from '@/views/pages/fangdong/formModel'
import fangdongAdd from '@/views/pages/fangdong/formAdd'
import fangwuleixingList from '@/views/pages/fangwuleixing/list'
import fangwuleixingDetail from '@/views/pages/fangwuleixing/formModel'
import fangwuleixingAdd from '@/views/pages/fangwuleixing/formAdd'
import newsList from '@/views/pages/news/list'
import fangyuanxinxiList from '@/views/pages/fangyuanxinxi/list'
import fangyuanxinxiDetail from '@/views/pages/fangyuanxinxi/formModel'
import fangyuanxinxiAdd from '@/views/pages/fangyuanxinxi/formAdd'
import storeupList from '@/views/pages/storeup/list'
import fangwuzulinList from '@/views/pages/fangwuzulin/list'
import fangwuzulinDetail from '@/views/pages/fangwuzulin/formModel'
import fangwuzulinAdd from '@/views/pages/fangwuzulin/formAdd'
import hetongxinxiList from '@/views/pages/hetongxinxi/list'
import hetongxinxiDetail from '@/views/pages/hetongxinxi/formModel'
import hetongxinxiAdd from '@/views/pages/hetongxinxi/formAdd'
import syslogList from '@/views/pages/syslog/list'
import syslogDetail from '@/views/pages/syslog/formModel'
import syslogAdd from '@/views/pages/syslog/formAdd'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'fangdongList',
			component: fangdongList
		}, {
			path: 'fangdongDetail',
			component: fangdongDetail
		}, {
			path: 'fangdongAdd',
			component: fangdongAdd
		}
		, {
			path: 'fangwuleixingList',
			component: fangwuleixingList
		}, {
			path: 'fangwuleixingDetail',
			component: fangwuleixingDetail
		}, {
			path: 'fangwuleixingAdd',
			component: fangwuleixingAdd
		}
		, {
			path: 'newsList',
			component: newsList
		}
		, {
			path: 'fangyuanxinxiList',
			component: fangyuanxinxiList
		}, {
			path: 'fangyuanxinxiDetail',
			component: fangyuanxinxiDetail
		}, {
			path: 'fangyuanxinxiAdd',
			component: fangyuanxinxiAdd
		}
		, {
			path: 'storeupList',
			component: storeupList
		}
		, {
			path: 'fangwuzulinList',
			component: fangwuzulinList
		}, {
			path: 'fangwuzulinDetail',
			component: fangwuzulinDetail
		}, {
			path: 'fangwuzulinAdd',
			component: fangwuzulinAdd
		}
		, {
			path: 'hetongxinxiList',
			component: hetongxinxiList
		}, {
			path: 'hetongxinxiDetail',
			component: hetongxinxiDetail
		}, {
			path: 'hetongxinxiAdd',
			component: hetongxinxiAdd
		}
		, {
			path: 'syslogList',
			component: syslogList
		}, {
			path: 'syslogDetail',
			component: syslogDetail
		}, {
			path: 'syslogAdd',
			component: syslogAdd
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
