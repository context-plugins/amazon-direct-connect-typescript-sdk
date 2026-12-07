export { AmazonDirectConnectClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AwsDirectConnect } from "./resources/aws-direct-connect.js";
export { Operations } from "./resources/operations.js";
export { ResiliencyGroupApi } from "./resources/resiliency-group-api.js";

export {
  acceptDirectConnectGatewayAssociationProposalRequestSchema,
  type AcceptDirectConnectGatewayAssociationProposalRequest,
} from "./models/accept-direct-connect-gateway-association-proposal-request.js";
export {
  acceptDirectConnectGatewayAssociationProposalResultSchema,
  type AcceptDirectConnectGatewayAssociationProposalResult,
} from "./models/accept-direct-connect-gateway-association-proposal-result.js";
export { AddressFamily, addressFamilySchema } from "./models/address-family.js";
export { AddressFamilyRoute, addressFamilyRouteSchema } from "./models/address-family-route.js";
export {
  AddressFamilyRouteFilters,
  addressFamilyRouteFiltersSchema,
} from "./models/address-family-route-filters.js";
export {
  allocateConnectionOnInterconnectRequestSchema,
  type AllocateConnectionOnInterconnectRequest,
} from "./models/allocate-connection-on-interconnect-request.js";
export {
  allocateHostedConnectionRequestSchema,
  type AllocateHostedConnectionRequest,
} from "./models/allocate-hosted-connection-request.js";
export {
  allocatePrivateVirtualInterfaceRequestSchema,
  type AllocatePrivateVirtualInterfaceRequest,
} from "./models/allocate-private-virtual-interface-request.js";
export {
  allocatePublicVirtualInterfaceRequestSchema,
  type AllocatePublicVirtualInterfaceRequest,
} from "./models/allocate-public-virtual-interface-request.js";
export {
  allocateTransitVirtualInterfaceRequestSchema,
  type AllocateTransitVirtualInterfaceRequest,
} from "./models/allocate-transit-virtual-interface-request.js";
export {
  allocateTransitVirtualInterfaceResultSchema,
  type AllocateTransitVirtualInterfaceResult,
} from "./models/allocate-transit-virtual-interface-result.js";
export { asPathSegmentSchema, type AsPathSegment } from "./models/as-path-segment.js";
export {
  associateConnectionWithLagRequestSchema,
  type AssociateConnectionWithLagRequest,
} from "./models/associate-connection-with-lag-request.js";
export {
  associateConnectionsToResiliencyGroupRequestSchema,
  type AssociateConnectionsToResiliencyGroupRequest,
} from "./models/associate-connections-to-resiliency-group-request.js";
export {
  associateConnectionsToResiliencyGroupResultSchema,
  type AssociateConnectionsToResiliencyGroupResult,
} from "./models/associate-connections-to-resiliency-group-result.js";
export {
  associateHostedConnectionRequestSchema,
  type AssociateHostedConnectionRequest,
} from "./models/associate-hosted-connection-request.js";
export {
  associateMacSecKeyRequestSchema,
  type AssociateMacSecKeyRequest,
} from "./models/associate-mac-sec-key-request.js";
export {
  associateMacSecKeyResponseSchema,
  type AssociateMacSecKeyResponse,
} from "./models/associate-mac-sec-key-response.js";
export {
  associateVirtualInterfaceRequestSchema,
  type AssociateVirtualInterfaceRequest,
} from "./models/associate-virtual-interface-request.js";
export { associatedCoreNetworkSchema, type AssociatedCoreNetwork } from "./models/associated-core-network.js";
export { associatedGatewaySchema, type AssociatedGateway } from "./models/associated-gateway.js";
export { AssociationState, associationStateSchema } from "./models/association-state.js";
export { AttachmentState, attachmentStateSchema } from "./models/attachment-state.js";
export { AttachmentType, attachmentTypeSchema } from "./models/attachment-type.js";
export { availableBillingModeSchema, type AvailableBillingMode } from "./models/available-billing-mode.js";
export { bgpPeerSchema, type BgpPeer } from "./models/bgp-peer.js";
export { BgpPeerState, bgpPeerStateSchema } from "./models/bgp-peer-state.js";
export { BgpStatus, bgpStatusSchema } from "./models/bgp-status.js";
export { BillingMode, billingModeSchema } from "./models/billing-mode.js";
export { BillingModeConnection, billingModeConnectionSchema } from "./models/billing-mode-connection.js";
export {
  BillingModeCreateConnectionRequest,
  billingModeCreateConnectionRequestSchema,
} from "./models/billing-mode-create-connection-request.js";
export {
  BillingModeCreateLagRequest,
  billingModeCreateLagRequestSchema,
} from "./models/billing-mode-create-lag-request.js";
export { BillingModeLag, billingModeLagSchema } from "./models/billing-mode-lag.js";
export {
  BillingModeUpdateConnectionsBillingModeRequest,
  billingModeUpdateConnectionsBillingModeRequestSchema,
} from "./models/billing-mode-update-connections-billing-mode-request.js";
export {
  BillingModeUpdateConnectionsBillingModeResponse,
  billingModeUpdateConnectionsBillingModeResponseSchema,
} from "./models/billing-mode-update-connections-billing-mode-response.js";
export {
  confirmConnectionRequestSchema,
  type ConfirmConnectionRequest,
} from "./models/confirm-connection-request.js";
export {
  confirmConnectionResponseSchema,
  type ConfirmConnectionResponse,
} from "./models/confirm-connection-response.js";
export {
  confirmCustomerAgreementRequestSchema,
  type ConfirmCustomerAgreementRequest,
} from "./models/confirm-customer-agreement-request.js";
export {
  confirmCustomerAgreementResponseSchema,
  type ConfirmCustomerAgreementResponse,
} from "./models/confirm-customer-agreement-response.js";
export {
  confirmPrivateVirtualInterfaceRequestSchema,
  type ConfirmPrivateVirtualInterfaceRequest,
} from "./models/confirm-private-virtual-interface-request.js";
export {
  confirmPrivateVirtualInterfaceResponseSchema,
  type ConfirmPrivateVirtualInterfaceResponse,
} from "./models/confirm-private-virtual-interface-response.js";
export {
  confirmPublicVirtualInterfaceRequestSchema,
  type ConfirmPublicVirtualInterfaceRequest,
} from "./models/confirm-public-virtual-interface-request.js";
export {
  confirmPublicVirtualInterfaceResponseSchema,
  type ConfirmPublicVirtualInterfaceResponse,
} from "./models/confirm-public-virtual-interface-response.js";
export {
  confirmTransitVirtualInterfaceRequestSchema,
  type ConfirmTransitVirtualInterfaceRequest,
} from "./models/confirm-transit-virtual-interface-request.js";
export {
  confirmTransitVirtualInterfaceResponseSchema,
  type ConfirmTransitVirtualInterfaceResponse,
} from "./models/confirm-transit-virtual-interface-response.js";
export { connectionSchema, type Connection } from "./models/connection.js";
export { ConnectionState, connectionStateSchema } from "./models/connection-state.js";
export { connectionsSchema, type Connections } from "./models/connections.js";
export { createBgpPeerRequestSchema, type CreateBgpPeerRequest } from "./models/create-bgp-peer-request.js";
export {
  createBgpPeerResponseSchema,
  type CreateBgpPeerResponse,
} from "./models/create-bgp-peer-response.js";
export {
  createConnectionRequestSchema,
  type CreateConnectionRequest,
} from "./models/create-connection-request.js";
export {
  createDirectConnectGatewayAssociationProposalRequestSchema,
  type CreateDirectConnectGatewayAssociationProposalRequest,
} from "./models/create-direct-connect-gateway-association-proposal-request.js";
export {
  createDirectConnectGatewayAssociationProposalResultSchema,
  type CreateDirectConnectGatewayAssociationProposalResult,
} from "./models/create-direct-connect-gateway-association-proposal-result.js";
export {
  createDirectConnectGatewayAssociationRequestSchema,
  type CreateDirectConnectGatewayAssociationRequest,
} from "./models/create-direct-connect-gateway-association-request.js";
export {
  createDirectConnectGatewayAssociationResultSchema,
  type CreateDirectConnectGatewayAssociationResult,
} from "./models/create-direct-connect-gateway-association-result.js";
export {
  createDirectConnectGatewayRequestSchema,
  type CreateDirectConnectGatewayRequest,
} from "./models/create-direct-connect-gateway-request.js";
export {
  createDirectConnectGatewayResultSchema,
  type CreateDirectConnectGatewayResult,
} from "./models/create-direct-connect-gateway-result.js";
export {
  createInterconnectRequestSchema,
  type CreateInterconnectRequest,
} from "./models/create-interconnect-request.js";
export { createLagRequestSchema, type CreateLagRequest } from "./models/create-lag-request.js";
export {
  createPrivateVirtualInterfaceRequestSchema,
  type CreatePrivateVirtualInterfaceRequest,
} from "./models/create-private-virtual-interface-request.js";
export {
  createPublicVirtualInterfaceRequestSchema,
  type CreatePublicVirtualInterfaceRequest,
} from "./models/create-public-virtual-interface-request.js";
export {
  createResiliencyGroupRequestSchema,
  type CreateResiliencyGroupRequest,
} from "./models/create-resiliency-group-request.js";
export {
  createResiliencyGroupResultSchema,
  type CreateResiliencyGroupResult,
} from "./models/create-resiliency-group-result.js";
export {
  createTransitVirtualInterfaceRequestSchema,
  type CreateTransitVirtualInterfaceRequest,
} from "./models/create-transit-virtual-interface-request.js";
export {
  createTransitVirtualInterfaceResultSchema,
  type CreateTransitVirtualInterfaceResult,
} from "./models/create-transit-virtual-interface-result.js";
export { customerAgreementSchema, type CustomerAgreement } from "./models/customer-agreement.js";
export { deleteBgpPeerRequestSchema, type DeleteBgpPeerRequest } from "./models/delete-bgp-peer-request.js";
export {
  deleteBgpPeerResponseSchema,
  type DeleteBgpPeerResponse,
} from "./models/delete-bgp-peer-response.js";
export {
  deleteConnectionRequestSchema,
  type DeleteConnectionRequest,
} from "./models/delete-connection-request.js";
export {
  deleteDirectConnectGatewayAssociationProposalRequestSchema,
  type DeleteDirectConnectGatewayAssociationProposalRequest,
} from "./models/delete-direct-connect-gateway-association-proposal-request.js";
export {
  deleteDirectConnectGatewayAssociationProposalResultSchema,
  type DeleteDirectConnectGatewayAssociationProposalResult,
} from "./models/delete-direct-connect-gateway-association-proposal-result.js";
export {
  deleteDirectConnectGatewayAssociationRequestSchema,
  type DeleteDirectConnectGatewayAssociationRequest,
} from "./models/delete-direct-connect-gateway-association-request.js";
export {
  deleteDirectConnectGatewayAssociationResultSchema,
  type DeleteDirectConnectGatewayAssociationResult,
} from "./models/delete-direct-connect-gateway-association-result.js";
export {
  deleteDirectConnectGatewayRequestSchema,
  type DeleteDirectConnectGatewayRequest,
} from "./models/delete-direct-connect-gateway-request.js";
export {
  deleteDirectConnectGatewayResultSchema,
  type DeleteDirectConnectGatewayResult,
} from "./models/delete-direct-connect-gateway-result.js";
export {
  deleteInterconnectRequestSchema,
  type DeleteInterconnectRequest,
} from "./models/delete-interconnect-request.js";
export {
  deleteInterconnectResponseSchema,
  type DeleteInterconnectResponse,
} from "./models/delete-interconnect-response.js";
export { deleteLagRequestSchema, type DeleteLagRequest } from "./models/delete-lag-request.js";
export {
  deleteResiliencyGroupRequestSchema,
  type DeleteResiliencyGroupRequest,
} from "./models/delete-resiliency-group-request.js";
export {
  deleteResiliencyGroupResultSchema,
  type DeleteResiliencyGroupResult,
} from "./models/delete-resiliency-group-result.js";
export {
  deleteVirtualInterfaceRequestSchema,
  type DeleteVirtualInterfaceRequest,
} from "./models/delete-virtual-interface-request.js";
export {
  deleteVirtualInterfaceResponseSchema,
  type DeleteVirtualInterfaceResponse,
} from "./models/delete-virtual-interface-response.js";
export {
  describeConnectionLoaRequestSchema,
  type DescribeConnectionLoaRequest,
} from "./models/describe-connection-loa-request.js";
export {
  describeConnectionLoaResponseSchema,
  type DescribeConnectionLoaResponse,
} from "./models/describe-connection-loa-response.js";
export {
  describeConnectionsOnInterconnectRequestSchema,
  type DescribeConnectionsOnInterconnectRequest,
} from "./models/describe-connections-on-interconnect-request.js";
export {
  describeConnectionsRequestSchema,
  type DescribeConnectionsRequest,
} from "./models/describe-connections-request.js";
export {
  describeCustomerMetadataResponseSchema,
  type DescribeCustomerMetadataResponse,
} from "./models/describe-customer-metadata-response.js";
export {
  describeDirectConnectGatewayAssociationProposalsRequestSchema,
  type DescribeDirectConnectGatewayAssociationProposalsRequest,
} from "./models/describe-direct-connect-gateway-association-proposals-request.js";
export {
  describeDirectConnectGatewayAssociationProposalsResultSchema,
  type DescribeDirectConnectGatewayAssociationProposalsResult,
} from "./models/describe-direct-connect-gateway-association-proposals-result.js";
export {
  describeDirectConnectGatewayAssociationsRequestSchema,
  type DescribeDirectConnectGatewayAssociationsRequest,
} from "./models/describe-direct-connect-gateway-associations-request.js";
export {
  describeDirectConnectGatewayAssociationsResultSchema,
  type DescribeDirectConnectGatewayAssociationsResult,
} from "./models/describe-direct-connect-gateway-associations-result.js";
export {
  describeDirectConnectGatewayAttachmentsRequestSchema,
  type DescribeDirectConnectGatewayAttachmentsRequest,
} from "./models/describe-direct-connect-gateway-attachments-request.js";
export {
  describeDirectConnectGatewayAttachmentsResultSchema,
  type DescribeDirectConnectGatewayAttachmentsResult,
} from "./models/describe-direct-connect-gateway-attachments-result.js";
export {
  describeDirectConnectGatewaysRequestSchema,
  type DescribeDirectConnectGatewaysRequest,
} from "./models/describe-direct-connect-gateways-request.js";
export {
  describeDirectConnectGatewaysResultSchema,
  type DescribeDirectConnectGatewaysResult,
} from "./models/describe-direct-connect-gateways-result.js";
export {
  describeHostedConnectionsRequestSchema,
  type DescribeHostedConnectionsRequest,
} from "./models/describe-hosted-connections-request.js";
export {
  describeInterconnectLoaRequestSchema,
  type DescribeInterconnectLoaRequest,
} from "./models/describe-interconnect-loa-request.js";
export {
  describeInterconnectLoaResponseSchema,
  type DescribeInterconnectLoaResponse,
} from "./models/describe-interconnect-loa-response.js";
export {
  describeInterconnectsRequestSchema,
  type DescribeInterconnectsRequest,
} from "./models/describe-interconnects-request.js";
export { describeLagsRequestSchema, type DescribeLagsRequest } from "./models/describe-lags-request.js";
export { describeLoaRequestSchema, type DescribeLoaRequest } from "./models/describe-loa-request.js";
export {
  describeRouterConfigurationRequestSchema,
  type DescribeRouterConfigurationRequest,
} from "./models/describe-router-configuration-request.js";
export {
  describeRouterConfigurationResponseSchema,
  type DescribeRouterConfigurationResponse,
} from "./models/describe-router-configuration-response.js";
export { describeTagsRequestSchema, type DescribeTagsRequest } from "./models/describe-tags-request.js";
export { describeTagsResponseSchema, type DescribeTagsResponse } from "./models/describe-tags-response.js";
export {
  describeVirtualInterfacesRequestSchema,
  type DescribeVirtualInterfacesRequest,
} from "./models/describe-virtual-interfaces-request.js";
export {
  directConnectClientExceptionSchema,
  type DirectConnectClientException,
} from "./models/direct-connect-client-exception.js";
export {
  directConnectClientExceptionErrorSchema,
  type DirectConnectClientExceptionError,
} from "./models/direct-connect-client-exception-error.js";
export { directConnectGatewaySchema, type DirectConnectGateway } from "./models/direct-connect-gateway.js";
export {
  directConnectGatewayAssociationSchema,
  type DirectConnectGatewayAssociation,
} from "./models/direct-connect-gateway-association.js";
export {
  directConnectGatewayAssociationProposalSchema,
  type DirectConnectGatewayAssociationProposal,
} from "./models/direct-connect-gateway-association-proposal.js";
export {
  directConnectGatewayAttachmentSchema,
  type DirectConnectGatewayAttachment,
} from "./models/direct-connect-gateway-attachment.js";
export {
  DirectConnectGatewayState,
  directConnectGatewayStateSchema,
} from "./models/direct-connect-gateway-state.js";
export {
  directConnectServerExceptionSchema,
  type DirectConnectServerException,
} from "./models/direct-connect-server-exception.js";
export {
  directConnectServerExceptionErrorSchema,
  type DirectConnectServerExceptionError,
} from "./models/direct-connect-server-exception-error.js";
export {
  disassociateConnectionFromLagRequestSchema,
  type DisassociateConnectionFromLagRequest,
} from "./models/disassociate-connection-from-lag-request.js";
export {
  disassociateConnectionsFromResiliencyGroupRequestSchema,
  type DisassociateConnectionsFromResiliencyGroupRequest,
} from "./models/disassociate-connections-from-resiliency-group-request.js";
export {
  disassociateConnectionsFromResiliencyGroupResultSchema,
  type DisassociateConnectionsFromResiliencyGroupResult,
} from "./models/disassociate-connections-from-resiliency-group-result.js";
export {
  disassociateMacSecKeyRequestSchema,
  type DisassociateMacSecKeyRequest,
} from "./models/disassociate-mac-sec-key-request.js";
export {
  disassociateMacSecKeyResponseSchema,
  type DisassociateMacSecKeyResponse,
} from "./models/disassociate-mac-sec-key-response.js";
export {
  getResiliencyGroupRequestSchema,
  type GetResiliencyGroupRequest,
} from "./models/get-resiliency-group-request.js";
export {
  getResiliencyGroupResultSchema,
  type GetResiliencyGroupResult,
} from "./models/get-resiliency-group-result.js";
export { HasLogicalRedundancy, hasLogicalRedundancySchema } from "./models/has-logical-redundancy.js";
export {
  HasLogicalRedundancyInterconnect,
  hasLogicalRedundancyInterconnectSchema,
} from "./models/has-logical-redundancy-interconnect.js";
export {
  HasLogicalRedundancyLag,
  hasLogicalRedundancyLagSchema,
} from "./models/has-logical-redundancy-lag.js";
export {
  IntendedResiliencyModel,
  intendedResiliencyModelSchema,
} from "./models/intended-resiliency-model.js";
export { interconnectSchema, type Interconnect } from "./models/interconnect.js";
export { InterconnectState, interconnectStateSchema } from "./models/interconnect-state.js";
export { interconnectsSchema, type Interconnects } from "./models/interconnects.js";
export { lagSchema, type Lag } from "./models/lag.js";
export { LagState, lagStateSchema } from "./models/lag-state.js";
export { lagsSchema, type Lags } from "./models/lags.js";
export {
  listResiliencyGroupAssociationsRequestSchema,
  type ListResiliencyGroupAssociationsRequest,
} from "./models/list-resiliency-group-associations-request.js";
export {
  listResiliencyGroupAssociationsResultSchema,
  type ListResiliencyGroupAssociationsResult,
} from "./models/list-resiliency-group-associations-result.js";
export {
  listResiliencyGroupsRequestSchema,
  type ListResiliencyGroupsRequest,
} from "./models/list-resiliency-groups-request.js";
export {
  listResiliencyGroupsResultSchema,
  type ListResiliencyGroupsResult,
} from "./models/list-resiliency-groups-result.js";
export {
  listVirtualInterfaceRoutesRequestSchema,
  type ListVirtualInterfaceRoutesRequest,
} from "./models/list-virtual-interface-routes-request.js";
export {
  listVirtualInterfaceRoutesResponseSchema,
  type ListVirtualInterfaceRoutesResponse,
} from "./models/list-virtual-interface-routes-response.js";
export {
  listVirtualInterfaceTestHistoryRequestSchema,
  type ListVirtualInterfaceTestHistoryRequest,
} from "./models/list-virtual-interface-test-history-request.js";
export {
  listVirtualInterfaceTestHistoryResponseSchema,
  type ListVirtualInterfaceTestHistoryResponse,
} from "./models/list-virtual-interface-test-history-response.js";
export { loaSchema, type Loa } from "./models/loa.js";
export { LoaContentType, loaContentTypeSchema } from "./models/loa-content-type.js";
export { locationSchema, type Location } from "./models/location.js";
export { locationsSchema, type Locations } from "./models/locations.js";
export { macSecKeySchema, type MacSecKey } from "./models/mac-sec-key.js";
export { newBgpPeerSchema, type NewBgpPeer } from "./models/new-bgp-peer.js";
export {
  newPrivateVirtualInterfaceSchema,
  type NewPrivateVirtualInterface,
} from "./models/new-private-virtual-interface.js";
export {
  newPrivateVirtualInterfaceAllocationSchema,
  type NewPrivateVirtualInterfaceAllocation,
} from "./models/new-private-virtual-interface-allocation.js";
export {
  newPublicVirtualInterfaceSchema,
  type NewPublicVirtualInterface,
} from "./models/new-public-virtual-interface.js";
export {
  newPublicVirtualInterfaceAllocationSchema,
  type NewPublicVirtualInterfaceAllocation,
} from "./models/new-public-virtual-interface-allocation.js";
export {
  newTransitVirtualInterfaceSchema,
  type NewTransitVirtualInterface,
} from "./models/new-transit-virtual-interface.js";
export {
  newTransitVirtualInterfaceAllocationSchema,
  type NewTransitVirtualInterfaceAllocation,
} from "./models/new-transit-virtual-interface-allocation.js";
export { NniPartnerType, nniPartnerTypeSchema } from "./models/nni-partner-type.js";
export { PathType, pathTypeSchema } from "./models/path-type.js";
export { ProposalState, proposalStateSchema } from "./models/proposal-state.js";
export { rateLimiterStatusSchema, type RateLimiterStatus } from "./models/rate-limiter-status.js";
export { resiliencyGroupSchema, type ResiliencyGroup } from "./models/resiliency-group.js";
export {
  resiliencyGroupAssociationSchema,
  type ResiliencyGroupAssociation,
} from "./models/resiliency-group-association.js";
export {
  resiliencyGroupSummarySchema,
  type ResiliencyGroupSummary,
} from "./models/resiliency-group-summary.js";
export { ResiliencyGroupType, resiliencyGroupTypeSchema } from "./models/resiliency-group-type.js";
export { resourceTagSchema, type ResourceTag } from "./models/resource-tag.js";
export { routeSchema, type Route } from "./models/route.js";
export { RouteDirection, routeDirectionSchema } from "./models/route-direction.js";
export { RouteDirectionRoute, routeDirectionRouteSchema } from "./models/route-direction-route.js";
export { routeFilterPrefixSchema, type RouteFilterPrefix } from "./models/route-filter-prefix.js";
export { routeFiltersSchema, type RouteFilters } from "./models/route-filters.js";
export { routerTypeSchema, type RouterType } from "./models/router-type.js";
export {
  startBgpFailoverTestRequestSchema,
  type StartBgpFailoverTestRequest,
} from "./models/start-bgp-failover-test-request.js";
export {
  startBgpFailoverTestResponseSchema,
  type StartBgpFailoverTestResponse,
} from "./models/start-bgp-failover-test-response.js";
export { State, stateSchema } from "./models/state.js";
export {
  StateAwsDirectConnectResiliencyGroupApi,
  stateAwsDirectConnectResiliencyGroupApiSchema,
} from "./models/state-aws-direct-connect-resiliency-group-api.js";
export {
  StateResiliencyGroupSummary,
  stateResiliencyGroupSummarySchema,
} from "./models/state-resiliency-group-summary.js";
export {
  stopBgpFailoverTestRequestSchema,
  type StopBgpFailoverTestRequest,
} from "./models/stop-bgp-failover-test-request.js";
export {
  stopBgpFailoverTestResponseSchema,
  type StopBgpFailoverTestResponse,
} from "./models/stop-bgp-failover-test-response.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { Type, typeSchema } from "./models/type.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export {
  updateConnectionRequestSchema,
  type UpdateConnectionRequest,
} from "./models/update-connection-request.js";
export {
  updateConnectionsBillingModeRequestSchema,
  type UpdateConnectionsBillingModeRequest,
} from "./models/update-connections-billing-mode-request.js";
export {
  updateConnectionsBillingModeResponseSchema,
  type UpdateConnectionsBillingModeResponse,
} from "./models/update-connections-billing-mode-response.js";
export {
  updateDirectConnectGatewayAssociationRequestSchema,
  type UpdateDirectConnectGatewayAssociationRequest,
} from "./models/update-direct-connect-gateway-association-request.js";
export {
  updateDirectConnectGatewayAssociationResultSchema,
  type UpdateDirectConnectGatewayAssociationResult,
} from "./models/update-direct-connect-gateway-association-result.js";
export {
  updateDirectConnectGatewayRequestSchema,
  type UpdateDirectConnectGatewayRequest,
} from "./models/update-direct-connect-gateway-request.js";
export {
  updateDirectConnectGatewayResponseSchema,
  type UpdateDirectConnectGatewayResponse,
} from "./models/update-direct-connect-gateway-response.js";
export { updateLagRequestSchema, type UpdateLagRequest } from "./models/update-lag-request.js";
export {
  updateResiliencyGroupRequestSchema,
  type UpdateResiliencyGroupRequest,
} from "./models/update-resiliency-group-request.js";
export {
  updateResiliencyGroupResultSchema,
  type UpdateResiliencyGroupResult,
} from "./models/update-resiliency-group-result.js";
export {
  updateVirtualInterfaceAttributesRequestSchema,
  type UpdateVirtualInterfaceAttributesRequest,
} from "./models/update-virtual-interface-attributes-request.js";
export { virtualGatewaySchema, type VirtualGateway } from "./models/virtual-gateway.js";
export { virtualGatewaysSchema, type VirtualGateways } from "./models/virtual-gateways.js";
export { virtualInterfaceSchema, type VirtualInterface } from "./models/virtual-interface.js";
export { VirtualInterfaceState, virtualInterfaceStateSchema } from "./models/virtual-interface-state.js";
export {
  virtualInterfaceTestHistorySchema,
  type VirtualInterfaceTestHistory,
} from "./models/virtual-interface-test-history.js";
export { virtualInterfacesSchema, type VirtualInterfaces } from "./models/virtual-interfaces.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsDirectConnectResiliencyGroupApi,
  xAmzTargetAwsDirectConnectResiliencyGroupApiSchema,
} from "./models/xamz-target-aws-direct-connect-resiliency-group-api.js";
export {
  XAmzTargetAllocateConnectionOnInterconnect,
  xAmzTargetAllocateConnectionOnInterconnectSchema,
} from "./models/xamz-target-allocate-connection-on-interconnect.js";
export {
  XAmzTargetAllocateHostedConnection,
  xAmzTargetAllocateHostedConnectionSchema,
} from "./models/xamz-target-allocate-hosted-connection.js";
export {
  XAmzTargetAllocatePrivateVirtualInterface,
  xAmzTargetAllocatePrivateVirtualInterfaceSchema,
} from "./models/xamz-target-allocate-private-virtual-interface.js";
export {
  XAmzTargetAllocatePublicVirtualInterface,
  xAmzTargetAllocatePublicVirtualInterfaceSchema,
} from "./models/xamz-target-allocate-public-virtual-interface.js";
export {
  XAmzTargetAllocateTransitVirtualInterface,
  xAmzTargetAllocateTransitVirtualInterfaceSchema,
} from "./models/xamz-target-allocate-transit-virtual-interface.js";
export {
  XAmzTargetAssociateConnectionWithLag,
  xAmzTargetAssociateConnectionWithLagSchema,
} from "./models/xamz-target-associate-connection-with-lag.js";
export {
  XAmzTargetAssociateConnectionsToResiliencyGroup,
  xAmzTargetAssociateConnectionsToResiliencyGroupSchema,
} from "./models/xamz-target-associate-connections-to-resiliency-group.js";
export {
  XAmzTargetAssociateHostedConnection,
  xAmzTargetAssociateHostedConnectionSchema,
} from "./models/xamz-target-associate-hosted-connection.js";
export {
  XAmzTargetAssociateMacSecKey,
  xAmzTargetAssociateMacSecKeySchema,
} from "./models/xamz-target-associate-mac-sec-key.js";
export {
  XAmzTargetAssociateVirtualInterface,
  xAmzTargetAssociateVirtualInterfaceSchema,
} from "./models/xamz-target-associate-virtual-interface.js";
export {
  XAmzTargetConfirmConnection,
  xAmzTargetConfirmConnectionSchema,
} from "./models/xamz-target-confirm-connection.js";
export {
  XAmzTargetConfirmCustomerAgreement,
  xAmzTargetConfirmCustomerAgreementSchema,
} from "./models/xamz-target-confirm-customer-agreement.js";
export {
  XAmzTargetConfirmPrivateVirtualInterface,
  xAmzTargetConfirmPrivateVirtualInterfaceSchema,
} from "./models/xamz-target-confirm-private-virtual-interface.js";
export {
  XAmzTargetConfirmPublicVirtualInterface,
  xAmzTargetConfirmPublicVirtualInterfaceSchema,
} from "./models/xamz-target-confirm-public-virtual-interface.js";
export {
  XAmzTargetConfirmTransitVirtualInterface,
  xAmzTargetConfirmTransitVirtualInterfaceSchema,
} from "./models/xamz-target-confirm-transit-virtual-interface.js";
export {
  XAmzTargetCreateBgpPeer,
  xAmzTargetCreateBgpPeerSchema,
} from "./models/xamz-target-create-bgp-peer.js";
export {
  XAmzTargetCreateConnection,
  xAmzTargetCreateConnectionSchema,
} from "./models/xamz-target-create-connection.js";
export {
  XAmzTargetCreateDirectConnectGateway,
  xAmzTargetCreateDirectConnectGatewaySchema,
} from "./models/xamz-target-create-direct-connect-gateway.js";
export {
  XAmzTargetCreateDirectConnectGatewayAssociation,
  xAmzTargetCreateDirectConnectGatewayAssociationSchema,
} from "./models/xamz-target-create-direct-connect-gateway-association.js";
export {
  XAmzTargetCreateDirectConnectGatewayAssociationProposal,
  xAmzTargetCreateDirectConnectGatewayAssociationProposalSchema,
} from "./models/xamz-target-create-direct-connect-gateway-association-proposal.js";
export {
  XAmzTargetCreateInterconnect,
  xAmzTargetCreateInterconnectSchema,
} from "./models/xamz-target-create-interconnect.js";
export { XAmzTargetCreateLag, xAmzTargetCreateLagSchema } from "./models/xamz-target-create-lag.js";
export {
  XAmzTargetCreatePrivateVirtualInterface,
  xAmzTargetCreatePrivateVirtualInterfaceSchema,
} from "./models/xamz-target-create-private-virtual-interface.js";
export {
  XAmzTargetCreatePublicVirtualInterface,
  xAmzTargetCreatePublicVirtualInterfaceSchema,
} from "./models/xamz-target-create-public-virtual-interface.js";
export {
  XAmzTargetCreateTransitVirtualInterface,
  xAmzTargetCreateTransitVirtualInterfaceSchema,
} from "./models/xamz-target-create-transit-virtual-interface.js";
export {
  XAmzTargetDeleteBgpPeer,
  xAmzTargetDeleteBgpPeerSchema,
} from "./models/xamz-target-delete-bgp-peer.js";
export {
  XAmzTargetDeleteConnection,
  xAmzTargetDeleteConnectionSchema,
} from "./models/xamz-target-delete-connection.js";
export {
  XAmzTargetDeleteDirectConnectGateway,
  xAmzTargetDeleteDirectConnectGatewaySchema,
} from "./models/xamz-target-delete-direct-connect-gateway.js";
export {
  XAmzTargetDeleteDirectConnectGatewayAssociation,
  xAmzTargetDeleteDirectConnectGatewayAssociationSchema,
} from "./models/xamz-target-delete-direct-connect-gateway-association.js";
export {
  XAmzTargetDeleteDirectConnectGatewayAssociationProposal,
  xAmzTargetDeleteDirectConnectGatewayAssociationProposalSchema,
} from "./models/xamz-target-delete-direct-connect-gateway-association-proposal.js";
export {
  XAmzTargetDeleteInterconnect,
  xAmzTargetDeleteInterconnectSchema,
} from "./models/xamz-target-delete-interconnect.js";
export { XAmzTargetDeleteLag, xAmzTargetDeleteLagSchema } from "./models/xamz-target-delete-lag.js";
export {
  XAmzTargetDeleteResiliencyGroup,
  xAmzTargetDeleteResiliencyGroupSchema,
} from "./models/xamz-target-delete-resiliency-group.js";
export {
  XAmzTargetDeleteVirtualInterface,
  xAmzTargetDeleteVirtualInterfaceSchema,
} from "./models/xamz-target-delete-virtual-interface.js";
export {
  XAmzTargetDescribeConnectionLoa,
  xAmzTargetDescribeConnectionLoaSchema,
} from "./models/xamz-target-describe-connection-loa.js";
export {
  XAmzTargetDescribeConnections,
  xAmzTargetDescribeConnectionsSchema,
} from "./models/xamz-target-describe-connections.js";
export {
  XAmzTargetDescribeConnectionsOnInterconnect,
  xAmzTargetDescribeConnectionsOnInterconnectSchema,
} from "./models/xamz-target-describe-connections-on-interconnect.js";
export {
  XAmzTargetDescribeCustomerMetadata,
  xAmzTargetDescribeCustomerMetadataSchema,
} from "./models/xamz-target-describe-customer-metadata.js";
export {
  XAmzTargetDescribeDirectConnectGatewayAssociationProposals,
  xAmzTargetDescribeDirectConnectGatewayAssociationProposalsSchema,
} from "./models/xamz-target-describe-direct-connect-gateway-association-proposals.js";
export {
  XAmzTargetDescribeDirectConnectGatewayAssociations,
  xAmzTargetDescribeDirectConnectGatewayAssociationsSchema,
} from "./models/xamz-target-describe-direct-connect-gateway-associations.js";
export {
  XAmzTargetDescribeDirectConnectGatewayAttachments,
  xAmzTargetDescribeDirectConnectGatewayAttachmentsSchema,
} from "./models/xamz-target-describe-direct-connect-gateway-attachments.js";
export {
  XAmzTargetDescribeDirectConnectGateways,
  xAmzTargetDescribeDirectConnectGatewaysSchema,
} from "./models/xamz-target-describe-direct-connect-gateways.js";
export {
  XAmzTargetDescribeHostedConnections,
  xAmzTargetDescribeHostedConnectionsSchema,
} from "./models/xamz-target-describe-hosted-connections.js";
export {
  XAmzTargetDescribeInterconnectLoa,
  xAmzTargetDescribeInterconnectLoaSchema,
} from "./models/xamz-target-describe-interconnect-loa.js";
export {
  XAmzTargetDescribeInterconnects,
  xAmzTargetDescribeInterconnectsSchema,
} from "./models/xamz-target-describe-interconnects.js";
export { XAmzTargetDescribeLags, xAmzTargetDescribeLagsSchema } from "./models/xamz-target-describe-lags.js";
export { XAmzTargetDescribeLoa, xAmzTargetDescribeLoaSchema } from "./models/xamz-target-describe-loa.js";
export {
  XAmzTargetDescribeLocations,
  xAmzTargetDescribeLocationsSchema,
} from "./models/xamz-target-describe-locations.js";
export {
  XAmzTargetDescribeRouterConfiguration,
  xAmzTargetDescribeRouterConfigurationSchema,
} from "./models/xamz-target-describe-router-configuration.js";
export { XAmzTargetDescribeTags, xAmzTargetDescribeTagsSchema } from "./models/xamz-target-describe-tags.js";
export {
  XAmzTargetDescribeVirtualGateways,
  xAmzTargetDescribeVirtualGatewaysSchema,
} from "./models/xamz-target-describe-virtual-gateways.js";
export {
  XAmzTargetDescribeVirtualInterfaces,
  xAmzTargetDescribeVirtualInterfacesSchema,
} from "./models/xamz-target-describe-virtual-interfaces.js";
export {
  XAmzTargetDisassociateConnectionFromLag,
  xAmzTargetDisassociateConnectionFromLagSchema,
} from "./models/xamz-target-disassociate-connection-from-lag.js";
export {
  XAmzTargetDisassociateConnectionsFromResiliencyGroup,
  xAmzTargetDisassociateConnectionsFromResiliencyGroupSchema,
} from "./models/xamz-target-disassociate-connections-from-resiliency-group.js";
export {
  XAmzTargetDisassociateMacSecKey,
  xAmzTargetDisassociateMacSecKeySchema,
} from "./models/xamz-target-disassociate-mac-sec-key.js";
export {
  XAmzTargetGetResiliencyGroup,
  xAmzTargetGetResiliencyGroupSchema,
} from "./models/xamz-target-get-resiliency-group.js";
export {
  XAmzTargetListResiliencyGroupAssociations,
  xAmzTargetListResiliencyGroupAssociationsSchema,
} from "./models/xamz-target-list-resiliency-group-associations.js";
export {
  XAmzTargetListResiliencyGroups,
  xAmzTargetListResiliencyGroupsSchema,
} from "./models/xamz-target-list-resiliency-groups.js";
export {
  XAmzTargetListVirtualInterfaceRoutes,
  xAmzTargetListVirtualInterfaceRoutesSchema,
} from "./models/xamz-target-list-virtual-interface-routes.js";
export {
  XAmzTargetListVirtualInterfaceTestHistory,
  xAmzTargetListVirtualInterfaceTestHistorySchema,
} from "./models/xamz-target-list-virtual-interface-test-history.js";
export {
  XAmzTargetStartBgpFailoverTest,
  xAmzTargetStartBgpFailoverTestSchema,
} from "./models/xamz-target-start-bgp-failover-test.js";
export {
  XAmzTargetStopBgpFailoverTest,
  xAmzTargetStopBgpFailoverTestSchema,
} from "./models/xamz-target-stop-bgp-failover-test.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export {
  XAmzTargetUpdateConnection,
  xAmzTargetUpdateConnectionSchema,
} from "./models/xamz-target-update-connection.js";
export {
  XAmzTargetUpdateConnectionsBillingMode,
  xAmzTargetUpdateConnectionsBillingModeSchema,
} from "./models/xamz-target-update-connections-billing-mode.js";
export {
  XAmzTargetUpdateDirectConnectGateway,
  xAmzTargetUpdateDirectConnectGatewaySchema,
} from "./models/xamz-target-update-direct-connect-gateway.js";
export {
  XAmzTargetUpdateDirectConnectGatewayAssociation,
  xAmzTargetUpdateDirectConnectGatewayAssociationSchema,
} from "./models/xamz-target-update-direct-connect-gateway-association.js";
export { XAmzTargetUpdateLag, xAmzTargetUpdateLagSchema } from "./models/xamz-target-update-lag.js";
export {
  XAmzTargetUpdateResiliencyGroup,
  xAmzTargetUpdateResiliencyGroupSchema,
} from "./models/xamz-target-update-resiliency-group.js";
export {
  XAmzTargetUpdateVirtualInterfaceAttributes,
  xAmzTargetUpdateVirtualInterfaceAttributesSchema,
} from "./models/xamz-target-update-virtual-interface-attributes.js";

export {
  CoreError as AmazonDirectConnectError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
