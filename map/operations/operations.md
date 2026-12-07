<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 15 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-direct-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### allocateConnectionOnInterconnect2

- **Signature**: `allocateConnectionOnInterconnect2(request: Operations.AllocateConnectionOnInterconnect2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AllocateConnectionOnInterconnect2Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#AllocateConnectionOnInterconnect`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.AllocateConnectionOnInterconnect2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AllocateConnectionOnInterconnect2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateConnectionOnInterconnect` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateConnectionOnInterconnect` | `xAmzTargetAllocateConnectionOnInterconnectSchema` | `src/models/xamz-target-allocate-connection-on-interconnect.ts` |

### allocateHostedConnection2

- **Signature**: `allocateHostedConnection2(request: Operations.AllocateHostedConnection2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AllocateHostedConnection2Error>`
- **Wire**: `POST /#AllocateHostedConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.AllocateHostedConnection2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AllocateHostedConnection2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateHostedConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateHostedConnection` | `xAmzTargetAllocateHostedConnectionSchema` | `src/models/xamz-target-allocate-hosted-connection.ts` |

### allocatePrivateVirtualInterface2

- **Signature**: `allocatePrivateVirtualInterface2(request: Operations.AllocatePrivateVirtualInterface2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AllocatePrivateVirtualInterface2Error>`
- **Wire**: `POST /#AllocatePrivateVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.AllocatePrivateVirtualInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AllocatePrivateVirtualInterface2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocatePrivateVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocatePrivateVirtualInterface` | `xAmzTargetAllocatePrivateVirtualInterfaceSchema` | `src/models/xamz-target-allocate-private-virtual-interface.ts` |

### allocatePublicVirtualInterface2

- **Signature**: `allocatePublicVirtualInterface2(request: Operations.AllocatePublicVirtualInterface2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AllocatePublicVirtualInterface2Error>`
- **Wire**: `POST /#AllocatePublicVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.AllocatePublicVirtualInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AllocatePublicVirtualInterface2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocatePublicVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocatePublicVirtualInterface` | `xAmzTargetAllocatePublicVirtualInterfaceSchema` | `src/models/xamz-target-allocate-public-virtual-interface.ts` |

### allocateTransitVirtualInterface2

- **Signature**: `allocateTransitVirtualInterface2(request: Operations.AllocateTransitVirtualInterface2Request, options?: RequestOptions): ApiPromise<undefined, Operations.AllocateTransitVirtualInterface2Error>`
- **Wire**: `POST /#AllocateTransitVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.AllocateTransitVirtualInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AllocateTransitVirtualInterface2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateTransitVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateTransitVirtualInterface` | `xAmzTargetAllocateTransitVirtualInterfaceSchema` | `src/models/xamz-target-allocate-transit-virtual-interface.ts` |

### associateConnectionsToResiliencyGroup

- **Signature**: `associateConnectionsToResiliencyGroup(request: Operations.AssociateConnectionsToResiliencyGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociateConnectionsToResiliencyGroupError>`
- **Wire**: `POST /#AssociateConnectionsToResiliencyGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.AssociateConnectionsToResiliencyGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateConnectionsToResiliencyGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateConnectionsToResiliencyGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateConnectionsToResiliencyGroup` | `xAmzTargetAssociateConnectionsToResiliencyGroupSchema` | `src/models/xamz-target-associate-connections-to-resiliency-group.ts` |

### confirmConnection2

- **Signature**: `confirmConnection2(request: Operations.ConfirmConnection2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmConnection2Error>`
- **Wire**: `POST /#ConfirmConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ConfirmConnection2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmConnection2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmConnection` | `xAmzTargetConfirmConnectionSchema` | `src/models/xamz-target-confirm-connection.ts` |

### confirmCustomerAgreement2

- **Signature**: `confirmCustomerAgreement2(request: Operations.ConfirmCustomerAgreement2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmCustomerAgreement2Error>`
- **Wire**: `POST /#ConfirmCustomerAgreement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ConfirmCustomerAgreement2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmCustomerAgreement2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmCustomerAgreement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmCustomerAgreement` | `xAmzTargetConfirmCustomerAgreementSchema` | `src/models/xamz-target-confirm-customer-agreement.ts` |

### confirmPrivateVirtualInterface2

- **Signature**: `confirmPrivateVirtualInterface2(request: Operations.ConfirmPrivateVirtualInterface2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmPrivateVirtualInterface2Error>`
- **Wire**: `POST /#ConfirmPrivateVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ConfirmPrivateVirtualInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmPrivateVirtualInterface2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmPrivateVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmPrivateVirtualInterface` | `xAmzTargetConfirmPrivateVirtualInterfaceSchema` | `src/models/xamz-target-confirm-private-virtual-interface.ts` |

### confirmPublicVirtualInterface2

- **Signature**: `confirmPublicVirtualInterface2(request: Operations.ConfirmPublicVirtualInterface2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmPublicVirtualInterface2Error>`
- **Wire**: `POST /#ConfirmPublicVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ConfirmPublicVirtualInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmPublicVirtualInterface2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmPublicVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmPublicVirtualInterface` | `xAmzTargetConfirmPublicVirtualInterfaceSchema` | `src/models/xamz-target-confirm-public-virtual-interface.ts` |

### confirmTransitVirtualInterface2

- **Signature**: `confirmTransitVirtualInterface2(request: Operations.ConfirmTransitVirtualInterface2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ConfirmTransitVirtualInterface2Error>`
- **Wire**: `POST /#ConfirmTransitVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ConfirmTransitVirtualInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfirmTransitVirtualInterface2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmTransitVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmTransitVirtualInterface` | `xAmzTargetConfirmTransitVirtualInterfaceSchema` | `src/models/xamz-target-confirm-transit-virtual-interface.ts` |

### disassociateConnectionsFromResiliencyGroup

- **Signature**: `disassociateConnectionsFromResiliencyGroup(request: Operations.DisassociateConnectionsFromResiliencyGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociateConnectionsFromResiliencyGroupError>`
- **Wire**: `POST /#DisassociateConnectionsFromResiliencyGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.DisassociateConnectionsFromResiliencyGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateConnectionsFromResiliencyGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateConnectionsFromResiliencyGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateConnectionsFromResiliencyGroup` | `xAmzTargetDisassociateConnectionsFromResiliencyGroupSchema` | `src/models/xamz-target-disassociate-connections-from-resiliency-group.ts` |

### listResiliencyGroupAssociations

- **Signature**: `listResiliencyGroupAssociations(request: Operations.ListResiliencyGroupAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListResiliencyGroupAssociationsError>`
- **Wire**: `POST /#ListResiliencyGroupAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ListResiliencyGroupAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResiliencyGroupAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListResiliencyGroupAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListResiliencyGroupAssociations` | `xAmzTargetListResiliencyGroupAssociationsSchema` | `src/models/xamz-target-list-resiliency-group-associations.ts` |

### listVirtualInterfaceRoutes

- **Signature**: `listVirtualInterfaceRoutes(request: Operations.ListVirtualInterfaceRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListVirtualInterfaceRoutesError>`
- **Wire**: `POST /#ListVirtualInterfaceRoutes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.ListVirtualInterfaceRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListVirtualInterfaceRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListVirtualInterfaceRoutes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListVirtualInterfaceRoutes` | `xAmzTargetListVirtualInterfaceRoutesSchema` | `src/models/xamz-target-list-virtual-interface-routes.ts` |

### updateConnectionsBillingMode

- **Signature**: `updateConnectionsBillingMode(request: Operations.UpdateConnectionsBillingModeRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateConnectionsBillingModeError>`
- **Wire**: `POST /#UpdateConnectionsBillingMode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `Operations.UpdateConnectionsBillingModeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateConnectionsBillingModeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateConnectionsBillingMode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateConnectionsBillingMode` | `xAmzTargetUpdateConnectionsBillingModeSchema` | `src/models/xamz-target-update-connections-billing-mode.ts` |

