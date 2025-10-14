/**
 * Interface for the 'Users' data
 */

export interface UsersEntity {
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: Date;
  createdDate: Date;
  version: number;
  id: number;
  name: string;
  email: string;
  username: string;
  mobile: string;
  branchCode: string;
  branch?: string;
  fullName?: string;
  roles: Role[];
}

export interface Role {
  id: number;
  name: string;
}


export interface CreateUserContext {
  name: string;
  email: string;
  username: string;
  mobile: string;
  branchCode: string;
  roles: Role[];
}

export interface Roles {
  id: number;
  name: string
}




