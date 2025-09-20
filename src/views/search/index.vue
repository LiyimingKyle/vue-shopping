<template>
  <div class="search">
    <van-nav-bar title="商品搜索" left-arrow @click-left="router.go(-1)" />

    <van-search v-model="input" show-action placeholder="请输入搜索关键词" clearable>
      <template #action>
        <div @click="goSearch(input)">搜索</div>
      </template>
    </van-search>

    <!-- 搜索历史 -->
    <div class="search-history">
      <div class="title">
        <span>最近搜索</span>
        <van-icon @click="clear" name="delete-o" size="16" />
      </div>
      <div class="list">
        <div class="list-item" v-for="item in historyList" :key="item" @click="goSearch(item)">
          {{ item }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { setHistoryList, getHistoryList } from '@/utils/storage.ts'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()
const input = ref('')
const historyList = ref(getHistoryList() || [])

function goSearch(key: string) {
  const index = historyList.value.indexOf(key)
  if (index !== -1) {
    historyList.value.splice(index, 1)
  }
  historyList.value.unshift(key)
  setHistoryList(historyList.value)
  router.push(`/searchList?search=${key}`)
}

function clear() {
  historyList.value = []
  setHistoryList(historyList.value)
}
</script>

<style lang="less" scoped>
.search {
  .searchBtn {
    background-color: #fa2209;
    color: #fff;
  }

  ::v-deep .van-search__action {
    background-color: #c21401;
    color: #fff;
    padding: 0 20px;
    border-radius: 0 5px 5px 0;
    margin-right: 10px;
  }

  ::v-deep .van-icon-arrow-left {
    color: #333;
  }

  .title {
    height: 40px;
    line-height: 40px;
    font-size: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
  }

  .list {
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding: 0 10px;
    gap: 5%;
  }

  .list-item {
    width: 30%;
    text-align: center;
    padding: 7px;
    line-height: 15px;
    border-radius: 50px;
    background: #fff;
    font-size: 13px;
    border: 1px solid #efefef;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin-bottom: 10px;
  }
}
</style>
