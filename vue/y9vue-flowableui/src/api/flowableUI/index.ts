/*
 * @Author: your name
 * @Date: 2021-05-19 09:41:06
 * @LastEditTime: 2026-06-29 14:46:09
 * @LastEditors: mengjuhua
 * @Description: 事项相关  
 * @FilePath: \y9-flowable\vue\y9vue-flowableUI\src\api\flowableUI\index.ts
 */
import Request from '@/api/lib/request';

var flowableRequest = new Request();

//获取事项列表
export function getItemList() {
    const params = {};
    return flowableRequest({
        url: '/api/item/getItemList',
        method: 'get',
        params: params
    });
}

//获取事项信息
export function getItem(itemId) {
    const params = {
        itemId: itemId
    };
    return flowableRequest({
        url: '/api/main/getItem',
        method: 'get',
        params: params
    });
}

//获取角色权限
export function getRole() {
    const params = {};
    return flowableRequest({
        url: '/api/main/getRole',
        method: 'get',
        params: params
    });
}

//获取岗位列表
export function getPositionList(count, itemId) {
    const params = { count: count, itemId: itemId };
    return flowableRequest({
        url: '/api/main/getPositionList',
        method: 'get',
        params: params
    });
}

//获取流程任务信息
export function getTaskOrProcessInfo(taskId, processInstanceId, type) {
    const params = {
        taskId: taskId,
        processInstanceId: processInstanceId,
        type: type
    };
    return flowableRequest({
        url: '/api/main/getTaskOrProcessInfo',
        method: 'get',
        params: params
    });
}

//获取新建数据
export function addData(itemId) {
    const params = {
        itemId: itemId
    };
    return flowableRequest({
        url: '/api/document/add',
        method: 'get',
        params: params
    });
}

//获取表单初始化数据
export function getFormInitData(url, processSerialNumber) {
    const params = {
        processSerialNumber: processSerialNumber
    };
    if (url == '') {
        url = '/api/y9form/getInitData';
    }
    return flowableRequest({
        url: url,
        method: 'get',
        params: params
    });
}

//获取待办件数据
export function getTodoData(taskId) {
    const params = {
        taskId: taskId
    };
    return flowableRequest({
        url: '/api/document/edit/todo',
        method: 'get',
        params: params
    });
}

export function getDoingData(documentId, processInstanceId) {
    const params = {
        documentId: documentId,
        processInstanceId: processInstanceId
    };
    return flowableRequest({
        url: '/api/document/edit/doing',
        method: 'get',
        params: params
    });
}

export function getDoneData(documentId, processInstanceId) {
    const params = {
        documentId: documentId,
        processInstanceId: processInstanceId
    };
    return flowableRequest({
        url: '/api/document/edit/done',
        method: 'get',
        params: params
    });
}

export function getMonitorDoingData(documentId, processInstanceId) {
    const params = {
        documentId: documentId,
        processInstanceId: processInstanceId
    };
    return flowableRequest({
        url: '/api/document/edit/doingAdmin',
        method: 'get',
        params: params
    });
}

export function getMonitorDoneData(documentId, processInstanceId) {
    const params = {
        documentId: documentId,
        processInstanceId: processInstanceId
    };
    return flowableRequest({
        url: '/api/document/edit/doneAdmin',
        method: 'get',
        params: params
    });
}

export function getMonitorChaoSongData(documentId, processInstanceId) {
    const params = {
        documentId: documentId,
        processInstanceId: processInstanceId
    };
    return flowableRequest({
        url: '/api/document/edit/doneAdmin',
        method: 'get',
        params: params
    });
}

//获取阅件左侧计数
export function getReadCount() {
    const params = {};
    return flowableRequest({
        url: '/api/main/getReadCount',
        method: 'get',
        params: params
    });
}
