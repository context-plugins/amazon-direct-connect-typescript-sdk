<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsDirectConnect — operations

Accessor: `client.awsDirectConnect` · Source: `src/resources/aws-direct-connect.ts` · 63 operations · Request and error types: namespace `AwsDirectConnect`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-direct-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptDirectConnectGatewayAssociationProposal

- **Signature**: `acceptDirectConnectGatewayAssociationProposal(request: AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalError>`
- **Wire**: `POST /#AcceptDirectConnectGatewayAssociationProposal`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### allocateConnectionOnInterconnect

- **Signature**: `allocateConnectionOnInterconnect(request: AwsDirectConnect.AllocateConnectionOnInterconnectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AllocateConnectionOnInterconnectError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#AllocateConnectionOnInterconnect`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AllocateConnectionOnInterconnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AllocateConnectionOnInterconnectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateConnectionOnInterconnect` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateConnectionOnInterconnect` | `xAmzTargetAllocateConnectionOnInterconnectSchema` | `src/models/xamz-target-allocate-connection-on-interconnect.ts` |

### allocateHostedConnection

- **Signature**: `allocateHostedConnection(request: AwsDirectConnect.AllocateHostedConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AllocateHostedConnectionError>`
- **Wire**: `POST /#AllocateHostedConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AllocateHostedConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AllocateHostedConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateHostedConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateHostedConnection` | `xAmzTargetAllocateHostedConnectionSchema` | `src/models/xamz-target-allocate-hosted-connection.ts` |

### allocatePrivateVirtualInterface

- **Signature**: `allocatePrivateVirtualInterface(request: AwsDirectConnect.AllocatePrivateVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AllocatePrivateVirtualInterfaceError>`
- **Wire**: `POST /#AllocatePrivateVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AllocatePrivateVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AllocatePrivateVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocatePrivateVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocatePrivateVirtualInterface` | `xAmzTargetAllocatePrivateVirtualInterfaceSchema` | `src/models/xamz-target-allocate-private-virtual-interface.ts` |

### allocatePublicVirtualInterface

- **Signature**: `allocatePublicVirtualInterface(request: AwsDirectConnect.AllocatePublicVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AllocatePublicVirtualInterfaceError>`
- **Wire**: `POST /#AllocatePublicVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AllocatePublicVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AllocatePublicVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocatePublicVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocatePublicVirtualInterface` | `xAmzTargetAllocatePublicVirtualInterfaceSchema` | `src/models/xamz-target-allocate-public-virtual-interface.ts` |

### allocateTransitVirtualInterface

- **Signature**: `allocateTransitVirtualInterface(request: AwsDirectConnect.AllocateTransitVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AllocateTransitVirtualInterfaceError>`
- **Wire**: `POST /#AllocateTransitVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AllocateTransitVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AllocateTransitVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAllocateTransitVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAllocateTransitVirtualInterface` | `xAmzTargetAllocateTransitVirtualInterfaceSchema` | `src/models/xamz-target-allocate-transit-virtual-interface.ts` |

### associateConnectionWithLag

- **Signature**: `associateConnectionWithLag(request: AwsDirectConnect.AssociateConnectionWithLagRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AssociateConnectionWithLagError>`
- **Wire**: `POST /#AssociateConnectionWithLag`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AssociateConnectionWithLagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AssociateConnectionWithLagRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateConnectionWithLag` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateConnectionWithLag` | `xAmzTargetAssociateConnectionWithLagSchema` | `src/models/xamz-target-associate-connection-with-lag.ts` |

### associateHostedConnection

- **Signature**: `associateHostedConnection(request: AwsDirectConnect.AssociateHostedConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AssociateHostedConnectionError>`
- **Wire**: `POST /#AssociateHostedConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AssociateHostedConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AssociateHostedConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateHostedConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateHostedConnection` | `xAmzTargetAssociateHostedConnectionSchema` | `src/models/xamz-target-associate-hosted-connection.ts` |

### associateMacSecKey

- **Signature**: `associateMacSecKey(request: AwsDirectConnect.AssociateMacSecKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AssociateMacSecKeyError>`
- **Wire**: `POST /#AssociateMacSecKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AssociateMacSecKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AssociateMacSecKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateMacSecKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateMacSecKey` | `xAmzTargetAssociateMacSecKeySchema` | `src/models/xamz-target-associate-mac-sec-key.ts` |

### associateVirtualInterface

- **Signature**: `associateVirtualInterface(request: AwsDirectConnect.AssociateVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.AssociateVirtualInterfaceError>`
- **Wire**: `POST /#AssociateVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.AssociateVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.AssociateVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateVirtualInterface` | `xAmzTargetAssociateVirtualInterfaceSchema` | `src/models/xamz-target-associate-virtual-interface.ts` |

### confirmConnection

- **Signature**: `confirmConnection(request: AwsDirectConnect.ConfirmConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.ConfirmConnectionError>`
- **Wire**: `POST /#ConfirmConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.ConfirmConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.ConfirmConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmConnection` | `xAmzTargetConfirmConnectionSchema` | `src/models/xamz-target-confirm-connection.ts` |

### confirmCustomerAgreement

- **Signature**: `confirmCustomerAgreement(request: AwsDirectConnect.ConfirmCustomerAgreementRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.ConfirmCustomerAgreementError>`
- **Wire**: `POST /#ConfirmCustomerAgreement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.ConfirmCustomerAgreementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.ConfirmCustomerAgreementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmCustomerAgreement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmCustomerAgreement` | `xAmzTargetConfirmCustomerAgreementSchema` | `src/models/xamz-target-confirm-customer-agreement.ts` |

### confirmPrivateVirtualInterface

- **Signature**: `confirmPrivateVirtualInterface(request: AwsDirectConnect.ConfirmPrivateVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.ConfirmPrivateVirtualInterfaceError>`
- **Wire**: `POST /#ConfirmPrivateVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.ConfirmPrivateVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.ConfirmPrivateVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmPrivateVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmPrivateVirtualInterface` | `xAmzTargetConfirmPrivateVirtualInterfaceSchema` | `src/models/xamz-target-confirm-private-virtual-interface.ts` |

### confirmPublicVirtualInterface

- **Signature**: `confirmPublicVirtualInterface(request: AwsDirectConnect.ConfirmPublicVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.ConfirmPublicVirtualInterfaceError>`
- **Wire**: `POST /#ConfirmPublicVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.ConfirmPublicVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.ConfirmPublicVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmPublicVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmPublicVirtualInterface` | `xAmzTargetConfirmPublicVirtualInterfaceSchema` | `src/models/xamz-target-confirm-public-virtual-interface.ts` |

### confirmTransitVirtualInterface

- **Signature**: `confirmTransitVirtualInterface(request: AwsDirectConnect.ConfirmTransitVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.ConfirmTransitVirtualInterfaceError>`
- **Wire**: `POST /#ConfirmTransitVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.ConfirmTransitVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.ConfirmTransitVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConfirmTransitVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConfirmTransitVirtualInterface` | `xAmzTargetConfirmTransitVirtualInterfaceSchema` | `src/models/xamz-target-confirm-transit-virtual-interface.ts` |

### createBgpPeer

- **Signature**: `createBgpPeer(request: AwsDirectConnect.CreateBgpPeerRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateBgpPeerError>`
- **Wire**: `POST /#CreateBGPPeer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateBgpPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateBgpPeerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateBgpPeer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateBgpPeer` | `xAmzTargetCreateBgpPeerSchema` | `src/models/xamz-target-create-bgp-peer.ts` |

### createConnection

- **Signature**: `createConnection(request: AwsDirectConnect.CreateConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateConnectionError>`
- **Wire**: `POST /#CreateConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateConnection` | `xAmzTargetCreateConnectionSchema` | `src/models/xamz-target-create-connection.ts` |

### createDirectConnectGateway

- **Signature**: `createDirectConnectGateway(request: AwsDirectConnect.CreateDirectConnectGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateDirectConnectGatewayError>`
- **Wire**: `POST /#CreateDirectConnectGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateDirectConnectGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateDirectConnectGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDirectConnectGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDirectConnectGateway` | `xAmzTargetCreateDirectConnectGatewaySchema` | `src/models/xamz-target-create-direct-connect-gateway.ts` |

### createDirectConnectGatewayAssociation

- **Signature**: `createDirectConnectGatewayAssociation(request: AwsDirectConnect.CreateDirectConnectGatewayAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateDirectConnectGatewayAssociationError>`
- **Wire**: `POST /#CreateDirectConnectGatewayAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateDirectConnectGatewayAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateDirectConnectGatewayAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDirectConnectGatewayAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDirectConnectGatewayAssociation` | `xAmzTargetCreateDirectConnectGatewayAssociationSchema` | `src/models/xamz-target-create-direct-connect-gateway-association.ts` |

### createDirectConnectGatewayAssociationProposal

- **Signature**: `createDirectConnectGatewayAssociationProposal(request: AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalError>`
- **Wire**: `POST /#CreateDirectConnectGatewayAssociationProposal`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDirectConnectGatewayAssociationProposal` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDirectConnectGatewayAssociationProposal` | `xAmzTargetCreateDirectConnectGatewayAssociationProposalSchema` | `src/models/xamz-target-create-direct-connect-gateway-association-proposal.ts` |

### createInterconnect

- **Signature**: `createInterconnect(request: AwsDirectConnect.CreateInterconnectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateInterconnectError>`
- **Wire**: `POST /#CreateInterconnect`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateInterconnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateInterconnectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateInterconnect` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateInterconnect` | `xAmzTargetCreateInterconnectSchema` | `src/models/xamz-target-create-interconnect.ts` |

### createLag

- **Signature**: `createLag(request: AwsDirectConnect.CreateLagRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateLagError>`
- **Wire**: `POST /#CreateLag`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateLagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateLagRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateLag` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateLag` | `xAmzTargetCreateLagSchema` | `src/models/xamz-target-create-lag.ts` |

### createPrivateVirtualInterface

- **Signature**: `createPrivateVirtualInterface(request: AwsDirectConnect.CreatePrivateVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreatePrivateVirtualInterfaceError>`
- **Wire**: `POST /#CreatePrivateVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreatePrivateVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreatePrivateVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePrivateVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePrivateVirtualInterface` | `xAmzTargetCreatePrivateVirtualInterfaceSchema` | `src/models/xamz-target-create-private-virtual-interface.ts` |

### createPublicVirtualInterface

- **Signature**: `createPublicVirtualInterface(request: AwsDirectConnect.CreatePublicVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreatePublicVirtualInterfaceError>`
- **Wire**: `POST /#CreatePublicVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreatePublicVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreatePublicVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePublicVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePublicVirtualInterface` | `xAmzTargetCreatePublicVirtualInterfaceSchema` | `src/models/xamz-target-create-public-virtual-interface.ts` |

### createTransitVirtualInterface

- **Signature**: `createTransitVirtualInterface(request: AwsDirectConnect.CreateTransitVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.CreateTransitVirtualInterfaceError>`
- **Wire**: `POST /#CreateTransitVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.CreateTransitVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.CreateTransitVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateTransitVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateTransitVirtualInterface` | `xAmzTargetCreateTransitVirtualInterfaceSchema` | `src/models/xamz-target-create-transit-virtual-interface.ts` |

### deleteBgpPeer

- **Signature**: `deleteBgpPeer(request: AwsDirectConnect.DeleteBgpPeerRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteBgpPeerError>`
- **Wire**: `POST /#DeleteBGPPeer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteBgpPeerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteBgpPeerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBgpPeer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBgpPeer` | `xAmzTargetDeleteBgpPeerSchema` | `src/models/xamz-target-delete-bgp-peer.ts` |

### deleteConnection

- **Signature**: `deleteConnection(request: AwsDirectConnect.DeleteConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteConnectionError>`
- **Wire**: `POST /#DeleteConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConnection` | `xAmzTargetDeleteConnectionSchema` | `src/models/xamz-target-delete-connection.ts` |

### deleteDirectConnectGateway

- **Signature**: `deleteDirectConnectGateway(request: AwsDirectConnect.DeleteDirectConnectGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteDirectConnectGatewayError>`
- **Wire**: `POST /#DeleteDirectConnectGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteDirectConnectGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteDirectConnectGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDirectConnectGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDirectConnectGateway` | `xAmzTargetDeleteDirectConnectGatewaySchema` | `src/models/xamz-target-delete-direct-connect-gateway.ts` |

### deleteDirectConnectGatewayAssociation

- **Signature**: `deleteDirectConnectGatewayAssociation(request: AwsDirectConnect.DeleteDirectConnectGatewayAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteDirectConnectGatewayAssociationError>`
- **Wire**: `POST /#DeleteDirectConnectGatewayAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteDirectConnectGatewayAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteDirectConnectGatewayAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDirectConnectGatewayAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDirectConnectGatewayAssociation` | `xAmzTargetDeleteDirectConnectGatewayAssociationSchema` | `src/models/xamz-target-delete-direct-connect-gateway-association.ts` |

### deleteDirectConnectGatewayAssociationProposal

- **Signature**: `deleteDirectConnectGatewayAssociationProposal(request: AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalError>`
- **Wire**: `POST /#DeleteDirectConnectGatewayAssociationProposal`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDirectConnectGatewayAssociationProposal` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDirectConnectGatewayAssociationProposal` | `xAmzTargetDeleteDirectConnectGatewayAssociationProposalSchema` | `src/models/xamz-target-delete-direct-connect-gateway-association-proposal.ts` |

### deleteInterconnect

- **Signature**: `deleteInterconnect(request: AwsDirectConnect.DeleteInterconnectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteInterconnectError>`
- **Wire**: `POST /#DeleteInterconnect`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteInterconnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteInterconnectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInterconnect` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInterconnect` | `xAmzTargetDeleteInterconnectSchema` | `src/models/xamz-target-delete-interconnect.ts` |

### deleteLag

- **Signature**: `deleteLag(request: AwsDirectConnect.DeleteLagRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteLagError>`
- **Wire**: `POST /#DeleteLag`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteLagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteLagRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLag` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLag` | `xAmzTargetDeleteLagSchema` | `src/models/xamz-target-delete-lag.ts` |

### deleteVirtualInterface

- **Signature**: `deleteVirtualInterface(request: AwsDirectConnect.DeleteVirtualInterfaceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DeleteVirtualInterfaceError>`
- **Wire**: `POST /#DeleteVirtualInterface`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DeleteVirtualInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DeleteVirtualInterfaceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVirtualInterface` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVirtualInterface` | `xAmzTargetDeleteVirtualInterfaceSchema` | `src/models/xamz-target-delete-virtual-interface.ts` |

### describeConnectionLoa

- **Signature**: `describeConnectionLoa(request: AwsDirectConnect.DescribeConnectionLoaRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeConnectionLoaError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeConnectionLoa`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeConnectionLoaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeConnectionLoaRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConnectionLoa` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConnectionLoa` | `xAmzTargetDescribeConnectionLoaSchema` | `src/models/xamz-target-describe-connection-loa.ts` |

### describeConnections

- **Signature**: `describeConnections(request: AwsDirectConnect.DescribeConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeConnectionsError>`
- **Wire**: `POST /#DescribeConnections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConnections` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConnections` | `xAmzTargetDescribeConnectionsSchema` | `src/models/xamz-target-describe-connections.ts` |

### describeConnectionsOnInterconnect

- **Signature**: `describeConnectionsOnInterconnect(request: AwsDirectConnect.DescribeConnectionsOnInterconnectRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeConnectionsOnInterconnectError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeConnectionsOnInterconnect`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeConnectionsOnInterconnectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeConnectionsOnInterconnectRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConnectionsOnInterconnect` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConnectionsOnInterconnect` | `xAmzTargetDescribeConnectionsOnInterconnectSchema` | `src/models/xamz-target-describe-connections-on-interconnect.ts` |

### describeCustomerMetadata

- **Signature**: `describeCustomerMetadata(request: AwsDirectConnect.DescribeCustomerMetadataRequest, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeCustomerMetadataError>`
- **Wire**: `POST /#DescribeCustomerMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeCustomerMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeCustomerMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCustomerMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCustomerMetadata` | `xAmzTargetDescribeCustomerMetadataSchema` | `src/models/xamz-target-describe-customer-metadata.ts` |

### describeDirectConnectGatewayAssociationProposals

- **Signature**: `describeDirectConnectGatewayAssociationProposals(request: AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsError>`
- **Wire**: `POST /#DescribeDirectConnectGatewayAssociationProposals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDirectConnectGatewayAssociationProposals` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDirectConnectGatewayAssociationProposals` | `xAmzTargetDescribeDirectConnectGatewayAssociationProposalsSchema` | `src/models/xamz-target-describe-direct-connect-gateway-association-proposals.ts` |

### describeDirectConnectGatewayAssociations

- **Signature**: `describeDirectConnectGatewayAssociations(request: AwsDirectConnect.DescribeDirectConnectGatewayAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewayAssociationsError>`
- **Wire**: `POST /#DescribeDirectConnectGatewayAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeDirectConnectGatewayAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeDirectConnectGatewayAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDirectConnectGatewayAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDirectConnectGatewayAssociations` | `xAmzTargetDescribeDirectConnectGatewayAssociationsSchema` | `src/models/xamz-target-describe-direct-connect-gateway-associations.ts` |

### describeDirectConnectGatewayAttachments

- **Signature**: `describeDirectConnectGatewayAttachments(request: AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsError>`
- **Wire**: `POST /#DescribeDirectConnectGatewayAttachments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDirectConnectGatewayAttachments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDirectConnectGatewayAttachments` | `xAmzTargetDescribeDirectConnectGatewayAttachmentsSchema` | `src/models/xamz-target-describe-direct-connect-gateway-attachments.ts` |

### describeDirectConnectGateways

- **Signature**: `describeDirectConnectGateways(request: AwsDirectConnect.DescribeDirectConnectGatewaysRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewaysError>`
- **Wire**: `POST /#DescribeDirectConnectGateways`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeDirectConnectGatewaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeDirectConnectGatewaysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDirectConnectGateways` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDirectConnectGateways` | `xAmzTargetDescribeDirectConnectGatewaysSchema` | `src/models/xamz-target-describe-direct-connect-gateways.ts` |

### describeHostedConnections

- **Signature**: `describeHostedConnections(request: AwsDirectConnect.DescribeHostedConnectionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeHostedConnectionsError>`
- **Wire**: `POST /#DescribeHostedConnections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeHostedConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeHostedConnectionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeHostedConnections` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeHostedConnections` | `xAmzTargetDescribeHostedConnectionsSchema` | `src/models/xamz-target-describe-hosted-connections.ts` |

### describeInterconnectLoa

- **Signature**: `describeInterconnectLoa(request: AwsDirectConnect.DescribeInterconnectLoaRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeInterconnectLoaError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeInterconnectLoa`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeInterconnectLoaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeInterconnectLoaRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInterconnectLoa` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInterconnectLoa` | `xAmzTargetDescribeInterconnectLoaSchema` | `src/models/xamz-target-describe-interconnect-loa.ts` |

### describeInterconnects

- **Signature**: `describeInterconnects(request: AwsDirectConnect.DescribeInterconnectsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeInterconnectsError>`
- **Wire**: `POST /#DescribeInterconnects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeInterconnectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeInterconnectsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInterconnects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInterconnects` | `xAmzTargetDescribeInterconnectsSchema` | `src/models/xamz-target-describe-interconnects.ts` |

### describeLags

- **Signature**: `describeLags(request: AwsDirectConnect.DescribeLagsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeLagsError>`
- **Wire**: `POST /#DescribeLags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeLagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeLagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLags` | `xAmzTargetDescribeLagsSchema` | `src/models/xamz-target-describe-lags.ts` |

### describeLoa

- **Signature**: `describeLoa(request: AwsDirectConnect.DescribeLoaRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeLoaError>`
- **Wire**: `POST /#DescribeLoa`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeLoaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeLoaRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLoa` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLoa` | `xAmzTargetDescribeLoaSchema` | `src/models/xamz-target-describe-loa.ts` |

### describeLocations

- **Signature**: `describeLocations(request: AwsDirectConnect.DescribeLocationsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeLocationsError>`
- **Wire**: `POST /#DescribeLocations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeLocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeLocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLocations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLocations` | `xAmzTargetDescribeLocationsSchema` | `src/models/xamz-target-describe-locations.ts` |

### describeRouterConfiguration

- **Signature**: `describeRouterConfiguration(request: AwsDirectConnect.DescribeRouterConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeRouterConfigurationError>`
- **Wire**: `POST /#DescribeRouterConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeRouterConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeRouterConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRouterConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRouterConfiguration` | `xAmzTargetDescribeRouterConfigurationSchema` | `src/models/xamz-target-describe-router-configuration.ts` |

### describeTags

- **Signature**: `describeTags(request: AwsDirectConnect.DescribeTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeTagsError>`
- **Wire**: `POST /#DescribeTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTags` | `xAmzTargetDescribeTagsSchema` | `src/models/xamz-target-describe-tags.ts` |

### describeVirtualGateways

- **Signature**: `describeVirtualGateways(request: AwsDirectConnect.DescribeVirtualGatewaysRequest, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeVirtualGatewaysError>`
- **Wire**: `POST /#DescribeVirtualGateways`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeVirtualGatewaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeVirtualGatewaysRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeVirtualGateways` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeVirtualGateways` | `xAmzTargetDescribeVirtualGatewaysSchema` | `src/models/xamz-target-describe-virtual-gateways.ts` |

### describeVirtualInterfaces

- **Signature**: `describeVirtualInterfaces(request: AwsDirectConnect.DescribeVirtualInterfacesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DescribeVirtualInterfacesError>`
- **Wire**: `POST /#DescribeVirtualInterfaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DescribeVirtualInterfacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DescribeVirtualInterfacesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeVirtualInterfaces` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeVirtualInterfaces` | `xAmzTargetDescribeVirtualInterfacesSchema` | `src/models/xamz-target-describe-virtual-interfaces.ts` |

### disassociateConnectionFromLag

- **Signature**: `disassociateConnectionFromLag(request: AwsDirectConnect.DisassociateConnectionFromLagRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DisassociateConnectionFromLagError>`
- **Wire**: `POST /#DisassociateConnectionFromLag`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DisassociateConnectionFromLagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DisassociateConnectionFromLagRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateConnectionFromLag` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateConnectionFromLag` | `xAmzTargetDisassociateConnectionFromLagSchema` | `src/models/xamz-target-disassociate-connection-from-lag.ts` |

### disassociateMacSecKey

- **Signature**: `disassociateMacSecKey(request: AwsDirectConnect.DisassociateMacSecKeyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.DisassociateMacSecKeyError>`
- **Wire**: `POST /#DisassociateMacSecKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.DisassociateMacSecKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.DisassociateMacSecKeyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateMacSecKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateMacSecKey` | `xAmzTargetDisassociateMacSecKeySchema` | `src/models/xamz-target-disassociate-mac-sec-key.ts` |

### listVirtualInterfaceTestHistory

- **Signature**: `listVirtualInterfaceTestHistory(request: AwsDirectConnect.ListVirtualInterfaceTestHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.ListVirtualInterfaceTestHistoryError>`
- **Wire**: `POST /#ListVirtualInterfaceTestHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.ListVirtualInterfaceTestHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.ListVirtualInterfaceTestHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListVirtualInterfaceTestHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListVirtualInterfaceTestHistory` | `xAmzTargetListVirtualInterfaceTestHistorySchema` | `src/models/xamz-target-list-virtual-interface-test-history.ts` |

### startBgpFailoverTest

- **Signature**: `startBgpFailoverTest(request: AwsDirectConnect.StartBgpFailoverTestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.StartBgpFailoverTestError>`
- **Wire**: `POST /#StartBgpFailoverTest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.StartBgpFailoverTestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.StartBgpFailoverTestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartBgpFailoverTest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartBgpFailoverTest` | `xAmzTargetStartBgpFailoverTestSchema` | `src/models/xamz-target-start-bgp-failover-test.ts` |

### stopBgpFailoverTest

- **Signature**: `stopBgpFailoverTest(request: AwsDirectConnect.StopBgpFailoverTestRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.StopBgpFailoverTestError>`
- **Wire**: `POST /#StopBgpFailoverTest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.StopBgpFailoverTestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.StopBgpFailoverTestRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopBgpFailoverTest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopBgpFailoverTest` | `xAmzTargetStopBgpFailoverTestSchema` | `src/models/xamz-target-stop-bgp-failover-test.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsDirectConnect.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsDirectConnect.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateConnection

- **Signature**: `updateConnection(request: AwsDirectConnect.UpdateConnectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.UpdateConnectionError>`
- **Wire**: `POST /#UpdateConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.UpdateConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.UpdateConnectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateConnection` | `xAmzTargetUpdateConnectionSchema` | `src/models/xamz-target-update-connection.ts` |

### updateDirectConnectGateway

- **Signature**: `updateDirectConnectGateway(request: AwsDirectConnect.UpdateDirectConnectGatewayRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.UpdateDirectConnectGatewayError>`
- **Wire**: `POST /#UpdateDirectConnectGateway`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.UpdateDirectConnectGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.UpdateDirectConnectGatewayRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDirectConnectGateway` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDirectConnectGateway` | `xAmzTargetUpdateDirectConnectGatewaySchema` | `src/models/xamz-target-update-direct-connect-gateway.ts` |

### updateDirectConnectGatewayAssociation

- **Signature**: `updateDirectConnectGatewayAssociation(request: AwsDirectConnect.UpdateDirectConnectGatewayAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.UpdateDirectConnectGatewayAssociationError>`
- **Wire**: `POST /#UpdateDirectConnectGatewayAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.UpdateDirectConnectGatewayAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.UpdateDirectConnectGatewayAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDirectConnectGatewayAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDirectConnectGatewayAssociation` | `xAmzTargetUpdateDirectConnectGatewayAssociationSchema` | `src/models/xamz-target-update-direct-connect-gateway-association.ts` |

### updateLag

- **Signature**: `updateLag(request: AwsDirectConnect.UpdateLagRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.UpdateLagError>`
- **Wire**: `POST /#UpdateLag`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.UpdateLagError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.UpdateLagRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLag` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLag` | `xAmzTargetUpdateLagSchema` | `src/models/xamz-target-update-lag.ts` |

### updateVirtualInterfaceAttributes

- **Signature**: `updateVirtualInterfaceAttributes(request: AwsDirectConnect.UpdateVirtualInterfaceAttributesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectConnect.UpdateVirtualInterfaceAttributesError>`
- **Wire**: `POST /#UpdateVirtualInterfaceAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectConnectError` with `kind: "api"`, an instance of `AwsDirectConnect.UpdateVirtualInterfaceAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectConnect.UpdateVirtualInterfaceAttributesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateVirtualInterfaceAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateVirtualInterfaceAttributes` | `xAmzTargetUpdateVirtualInterfaceAttributesSchema` | `src/models/xamz-target-update-virtual-interface-attributes.ts` |

