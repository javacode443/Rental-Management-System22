const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '新闻资讯管理',
					icon: 'icon-common12',
					child:[
						{
							name:'公告栏',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '房源信息管理',
					icon: 'icon-common3',
					child:[
						{
							name:'房源信息',
							url:'/index/fangyuanxinxiList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "Java Web的租房管理系统"
        } 
    }
}
export default config
