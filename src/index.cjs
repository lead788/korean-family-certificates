'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestFamilyCertDetail: { path: "/rest/req_family_cert_family_detail", method: "POST" },
	getFamilyCertDetail: { path: "/rest/get_family_cert_family_detail", method: "POST" },
	requestBasicCertDetail: { path: "/rest/req_family_cert_basic_detail", method: "POST" },
	getBasicCertDetail: { path: "/rest/get_family_cert_basic_detail", method: "POST" },
	requestMarriageCertDetail: { path: "/rest/req_family_cert_marriage_detail", method: "POST" },
	getMarriageCertDetail: { path: "/rest/get_family_cert_marriage_detail", method: "POST" },
	requestAdoptionCert: { path: "/rest/req_family_cert_adoption", method: "POST" },
	getAdoptionCert: { path: "/rest/get_family_cert_adoption", method: "POST" },
	requestAdoptionCertDetail: { path: "/rest/req_family_cert_adoption_detail", method: "POST" },
	getAdoptionCertDetail: { path: "/rest/get_family_cert_adoption_detail", method: "POST" },
	requestFullAdoptionCert: { path: "/rest/req_family_cert_full_adoption", method: "POST" },
	getFullAdoptionCert: { path: "/rest/get_family_cert_full_adoption", method: "POST" },
	requestFullAdoptionCertDetail: { path: "/rest/req_family_cert_full_adoption_detail", method: "POST" },
	getFullAdoptionCertDetail: { path: "/rest/get_family_cert_full_adoption_detail", method: "POST" },
};

/** 가족관계증명서 상세 조회 요청 */
function requestFamilyCertDetail(input, options) {
	return request(OPS.requestFamilyCertDetail, input, options);
}

/** 가족관계증명서 상세 조회 결과 조회 */
function getFamilyCertDetail(input, options) {
	return request(OPS.getFamilyCertDetail, input, options);
}

/** 기본증명서 상세 조회 요청 */
function requestBasicCertDetail(input, options) {
	return request(OPS.requestBasicCertDetail, input, options);
}

/** 기본증명서 상세 조회 결과 조회 */
function getBasicCertDetail(input, options) {
	return request(OPS.getBasicCertDetail, input, options);
}

/** 혼인관계증명서 상세 조회 요청 */
function requestMarriageCertDetail(input, options) {
	return request(OPS.requestMarriageCertDetail, input, options);
}

/** 혼인관계증명서 상세 조회 결과 조회 */
function getMarriageCertDetail(input, options) {
	return request(OPS.getMarriageCertDetail, input, options);
}

/** 입양관계증명서 조회 요청 */
function requestAdoptionCert(input, options) {
	return request(OPS.requestAdoptionCert, input, options);
}

/** 입양관계증명서 조회 결과 조회 */
function getAdoptionCert(input, options) {
	return request(OPS.getAdoptionCert, input, options);
}

/** 입양관계증명서 상세 조회 요청 */
function requestAdoptionCertDetail(input, options) {
	return request(OPS.requestAdoptionCertDetail, input, options);
}

/** 입양관계증명서 상세 조회 결과 조회 */
function getAdoptionCertDetail(input, options) {
	return request(OPS.getAdoptionCertDetail, input, options);
}

/** 친양자입양관계증명서 조회 요청 */
function requestFullAdoptionCert(input, options) {
	return request(OPS.requestFullAdoptionCert, input, options);
}

/** 친양자입양관계증명서 조회 결과 조회 */
function getFullAdoptionCert(input, options) {
	return request(OPS.getFullAdoptionCert, input, options);
}

/** 친양자입양관계증명서 상세 조회 요청 */
function requestFullAdoptionCertDetail(input, options) {
	return request(OPS.requestFullAdoptionCertDetail, input, options);
}

/** 친양자입양관계증명서 상세 조회 결과 조회 */
function getFullAdoptionCertDetail(input, options) {
	return request(OPS.getFullAdoptionCertDetail, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFamilyCertDetail(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFamilyCertDetail({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBasicCertDetail(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBasicCertDetail({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForMarriageCertDetail(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getMarriageCertDetail({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForAdoptionCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getAdoptionCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForAdoptionCertDetail(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getAdoptionCertDetail({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFullAdoptionCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFullAdoptionCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForFullAdoptionCertDetail(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getFullAdoptionCertDetail({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestFamilyCertDetail: bind(requestFamilyCertDetail),
		getFamilyCertDetail: bind(getFamilyCertDetail),
		requestBasicCertDetail: bind(requestBasicCertDetail),
		getBasicCertDetail: bind(getBasicCertDetail),
		requestMarriageCertDetail: bind(requestMarriageCertDetail),
		getMarriageCertDetail: bind(getMarriageCertDetail),
		requestAdoptionCert: bind(requestAdoptionCert),
		getAdoptionCert: bind(getAdoptionCert),
		requestAdoptionCertDetail: bind(requestAdoptionCertDetail),
		getAdoptionCertDetail: bind(getAdoptionCertDetail),
		requestFullAdoptionCert: bind(requestFullAdoptionCert),
		getFullAdoptionCert: bind(getFullAdoptionCert),
		requestFullAdoptionCertDetail: bind(requestFullAdoptionCertDetail),
		getFullAdoptionCertDetail: bind(getFullAdoptionCertDetail),
		waitForFamilyCertDetail: function (id, options) { return waitForFamilyCertDetail(id, Object.assign({}, base, options)); },
		waitForBasicCertDetail: function (id, options) { return waitForBasicCertDetail(id, Object.assign({}, base, options)); },
		waitForMarriageCertDetail: function (id, options) { return waitForMarriageCertDetail(id, Object.assign({}, base, options)); },
		waitForAdoptionCert: function (id, options) { return waitForAdoptionCert(id, Object.assign({}, base, options)); },
		waitForAdoptionCertDetail: function (id, options) { return waitForAdoptionCertDetail(id, Object.assign({}, base, options)); },
		waitForFullAdoptionCert: function (id, options) { return waitForFullAdoptionCert(id, Object.assign({}, base, options)); },
		waitForFullAdoptionCertDetail: function (id, options) { return waitForFullAdoptionCertDetail(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestFamilyCertDetail;
module.exports.default = requestFamilyCertDetail;
Object.assign(module.exports, { requestFamilyCertDetail, getFamilyCertDetail, requestBasicCertDetail, getBasicCertDetail, requestMarriageCertDetail, getMarriageCertDetail, requestAdoptionCert, getAdoptionCert, requestAdoptionCertDetail, getAdoptionCertDetail, requestFullAdoptionCert, getFullAdoptionCert, requestFullAdoptionCertDetail, getFullAdoptionCertDetail, waitForFamilyCertDetail, waitForBasicCertDetail, waitForMarriageCertDetail, waitForAdoptionCert, waitForAdoptionCertDetail, waitForFullAdoptionCert, waitForFullAdoptionCertDetail, createClient, ApickError });
