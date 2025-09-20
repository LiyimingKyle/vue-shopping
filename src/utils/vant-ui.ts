import { createApp } from 'vue'
import App from '@/App.vue'
import 'vant/lib/index.css'
import { Tab, Tabs, Checkbox, Dialog, ActionSheet, Icon, Search, Swipe, SwipeItem, Grid, GridItem, Toast, Button, Switch, Rate, Tabbar, TabbarItem, NavBar, Lazyload  } from 'vant'

const app = createApp(App)
app.use(Tabbar)
app.use(TabbarItem)
app.use(NavBar)
app.use(Toast)
app.use(Search)
app.use(Swipe)
app.use(SwipeItem)
app.use(Grid)
app.use(GridItem)
app.use(Icon)
app.use(Button)
app.use(Switch)
app.use(Rate)
app.use(Lazyload)
app.use(Dialog)
app.use(ActionSheet)
app.use(Checkbox)
app.use(Tabs)
app.use(Tab)

