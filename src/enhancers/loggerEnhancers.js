

export const loggerEnhancers = ({getState}) => next => action => {
    console.log(getState());

    return next(action);
}