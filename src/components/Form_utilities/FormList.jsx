
const FormList = ({children, dataList, nameOfClass}) => {
    return (
        <>
            {/* use child to add component inside component */}
            {dataList.map((item, idx) => {
                    {    return (
                            <div key={item.id} className={nameOfClass} id={item.id}>
                                {children}
                            </div>
                        )
                    }
                })
            }
        </>
    )
}

export {FormList}