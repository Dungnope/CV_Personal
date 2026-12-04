const changeData = (data, fn) => {
    fn(data);
}

const changeDataObj = (obj, data, fn) => {
    fn({...obj, [data]: data});
}


export {changeData, changeDataObj};