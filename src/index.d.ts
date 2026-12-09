export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestFamilyCertDetailInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 가족관계증명서 상세 조회 요청 */
export function requestFamilyCertDetail(input: RequestFamilyCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFamilyCertDetailInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 가족관계증명서 상세 조회 결과 조회 */
export function getFamilyCertDetail(input: GetFamilyCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestBasicCertDetailInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 기본증명서 상세 조회 요청 */
export function requestBasicCertDetail(input: RequestBasicCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBasicCertDetailInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 기본증명서 상세 조회 결과 조회 */
export function getBasicCertDetail(input: GetBasicCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestMarriageCertDetailInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 혼인관계증명서 상세 조회 요청 */
export function requestMarriageCertDetail(input: RequestMarriageCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetMarriageCertDetailInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 혼인관계증명서 상세 조회 결과 조회 */
export function getMarriageCertDetail(input: GetMarriageCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestAdoptionCertInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 입양관계증명서 조회 요청 */
export function requestAdoptionCert(input: RequestAdoptionCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetAdoptionCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 입양관계증명서 조회 결과 조회 */
export function getAdoptionCert(input: GetAdoptionCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestAdoptionCertDetailInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 입양관계증명서 상세 조회 요청 */
export function requestAdoptionCertDetail(input: RequestAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetAdoptionCertDetailInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 입양관계증명서 상세 조회 결과 조회 */
export function getAdoptionCertDetail(input: GetAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFullAdoptionCertInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 친양자입양관계증명서 조회 요청 */
export function requestFullAdoptionCert(input: RequestFullAdoptionCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFullAdoptionCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 친양자입양관계증명서 조회 결과 조회 */
export function getFullAdoptionCert(input: GetFullAdoptionCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestFullAdoptionCertDetailInput {
	/** 발급 대상자 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthday: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	provider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
	/** 결과 형식. pdf(PDF 원본 포함, 기본)·json(발급 정보만) */
	format?: string;
}
/** 친양자입양관계증명서 상세 조회 요청 */
export function requestFullAdoptionCertDetail(input: RequestFullAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetFullAdoptionCertDetailInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 친양자입양관계증명서 상세 조회 결과 조회 */
export function getFullAdoptionCertDetail(input: GetFullAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForFamilyCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForBasicCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForMarriageCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForAdoptionCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForAdoptionCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFullAdoptionCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForFullAdoptionCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestFamilyCertDetail(input: RequestFamilyCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;
	getFamilyCertDetail(input: GetFamilyCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestBasicCertDetail(input: RequestBasicCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;
	getBasicCertDetail(input: GetBasicCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestMarriageCertDetail(input: RequestMarriageCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;
	getMarriageCertDetail(input: GetMarriageCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestAdoptionCert(input: RequestAdoptionCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getAdoptionCert(input: GetAdoptionCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestAdoptionCertDetail(input: RequestAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;
	getAdoptionCertDetail(input: GetAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFullAdoptionCert(input: RequestFullAdoptionCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getFullAdoptionCert(input: GetFullAdoptionCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestFullAdoptionCertDetail(input: RequestFullAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickResponse>;
	getFullAdoptionCertDetail(input: GetFullAdoptionCertDetailInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForFamilyCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForBasicCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForMarriageCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForAdoptionCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForAdoptionCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFullAdoptionCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForFullAdoptionCertDetail(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestFamilyCertDetail;
export default main;
