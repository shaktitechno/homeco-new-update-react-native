
export const monthDateYearFormate = (date:any) => {
    const formate = {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    };

    return (
        new Date(date)?.toLocaleDateString("en-US", formate)
    )
}

export const forwardSlasDateFormate = (date:any) => {
 
    return (
        new Date(date)?.toLocaleDateString("en-US")
    )
}


export const dateFromNow = (date:any) => {
    const date1 = new Date();
    const date2 = new Date(date);
    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); 

    return (
        1
    //    30 - diffDays
    )
}
