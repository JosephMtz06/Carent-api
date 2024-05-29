export enum Messages {
    INIT_SERVER = 'CARENT API is working...',
    RANDOM_INIT = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    SHOW_DATA = 'Información de la tabla ',
    EMPTY_TABLE = 'La tabla seleccionada está vacia o no existe',
    NOT_FOUND_ROW = 'El Id sumnistrado en la ruta no coincide con ningun valor en la tabla seleccionada',
    CREATED_ROW = 'Una nueva fila ha sido creada',
    UPDATE_ROW = 'Una fila ha sido actualizada',
    UPDATE_ROWS = 'Todas las filas han sido actualizadas',
    DELETE_ROW = 'Una fila ha sido borrada',
    DELETE_ALL_ROWS = 'La tabla seleccionada ha sido vaciada',
    DUPLICATED_ROW = 'Esta fila que se intenta insertar ya existe en la base de datos',
    AUTH_ERROR = 'El usuario o la contraseña son incorrectos',
    AUTH_UNAUTHORIZED = 'El usuario no tiene permisos de acceso o esta inactivo',
    AUTH_SUCCESS = 'Has ingresado correctamente, bienvenido...'
}